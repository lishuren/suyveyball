using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SurveyService.Domain.Entities;
using SurveyService.Persistence;
using System.Security.Claims;

namespace SurveyService.Controllers
{
    [Route("api/v1/auth")]
    [ApiController]
    public class TokenController : ControllerBase
    {
        private readonly SurveyDbContext _db;
        private readonly JwtService _jwtService;

        public TokenController(SurveyDbContext db, JwtService jwtService)
        {
            _db = db;
            _jwtService = jwtService;
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> Refresh([FromBody] RefreshRequest req)
        {
            var token = await _db.RefreshTokens.Include(t => t.User).FirstOrDefaultAsync(t => t.Token == req.RefreshToken && t.RevokedAt == null);
            if (token == null) return Unauthorized(new { message = "Invalid refresh token" });
            if (token.ExpiresAt < DateTime.UtcNow) return Unauthorized(new { message = "Refresh token expired" });

            var user = token.User!;
            var newAccess = _jwtService.GenerateToken(user.Id, user.UserName, user.Role);
            // Optionally rotate refresh token
            token.RevokedAt = DateTime.UtcNow;
            var newRefresh = new RefreshToken
            {
                UserId = user.Id,
                Token = Guid.NewGuid().ToString(),
                ExpiresAt = DateTime.UtcNow.AddDays(30)
            };
            _db.RefreshTokens.Add(newRefresh);
            await _db.SaveChangesAsync();

            return Ok(new { token = newAccess, refreshToken = newRefresh.Token, expiresIn = 3600 });
        }

        [Authorize]
        [HttpPost("logout")]
        public async Task<IActionResult> Logout([FromBody] LogoutRequest req)
        {
            var userId = User.FindFirstValue("id");
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var token = await _db.RefreshTokens.FirstOrDefaultAsync(t => t.Token == req.RefreshToken && t.UserId == userId && t.RevokedAt == null);
            if (token != null)
            {
                token.RevokedAt = DateTime.UtcNow;
                await _db.SaveChangesAsync();
            }

            return NoContent();
        }
    }

    public record RefreshRequest(string RefreshToken);
    public record LogoutRequest(string RefreshToken);
}