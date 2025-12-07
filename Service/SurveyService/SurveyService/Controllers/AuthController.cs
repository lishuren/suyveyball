using Microsoft.AspNetCore.Mvc;
using SurveyService.Persistence;
using SurveyService.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;

namespace SurveyService.Controllers
{
    [Route("api/v1/auth")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly SurveyDbContext _db;
        private readonly IPasswordHasher<User> _hasher;
        private readonly JwtService _jwtService;

        public AuthController(SurveyDbContext db, IPasswordHasher<User> hasher, JwtService jwtService)
        {
            _db = db;
            _hasher = hasher;
            _jwtService = jwtService;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest req)
        {
            var user = await _db.Users.FirstOrDefaultAsync(u => u.UserName == req.UserName);
            if (user == null) return Unauthorized(new { message = "Invalid credentials" });

            var result = _hasher.VerifyHashedPassword(user, user.PasswordHash ?? string.Empty, req.Password);
            if (result == PasswordVerificationResult.Failed) return Unauthorized(new { message = "Invalid credentials" });

            var accessToken = _jwtService.GenerateToken(user.Id, user.UserName, user.Role);

            // Create and persist refresh token
            var refreshTokenValue = Guid.NewGuid().ToString();
            var refreshToken = new RefreshToken
            {
                UserId = user.Id,
                Token = refreshTokenValue,
                ExpiresAt = DateTime.UtcNow.AddDays(30)
            };
            _db.RefreshTokens.Add(refreshToken);
            await _db.SaveChangesAsync();

            return Ok(new LoginResponse(accessToken, refreshTokenValue, 3600, new UserDto(user.Id, user.UserName, user.Role)));
        }
    }

    public record LoginRequest(string UserName, string Password);
    public record LoginResponse(string Token, string RefreshToken, int ExpiresIn, UserDto User);
    public record UserDto(string Id, string UserName, string Role);
}