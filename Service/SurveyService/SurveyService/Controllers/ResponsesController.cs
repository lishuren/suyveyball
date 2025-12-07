using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SurveyService.Domain.Entities;
using SurveyService.Persistence;
using System.Security.Claims;
using System.Text.Json;

namespace SurveyService.Controllers
{
    [Route("api/v1/responses")]
    [ApiController]
    public class ResponsesController : ControllerBase
    {
        private readonly SurveyDbContext _db;

        public ResponsesController(SurveyDbContext db)
        {
            _db = db;
        }

        [HttpPost("{surveyId}")]
        [AllowAnonymous]
        public async Task<IActionResult> Submit(string surveyId, [FromBody] SubmitResponseRequest req)
        {
            var survey = await _db.Surveys.FirstOrDefaultAsync(s => s.Id == surveyId);
            if (survey == null) return NotFound(new { message = "Survey not found" });
            if (survey.Status != "Published") return BadRequest(new { message = "Survey is not open for responses" });

            var userId = User.FindFirstValue("id");
            if (userId == null && !survey.AllowAnonymous) return Unauthorized(new { message = "Anonymous responses not allowed for this survey" });

            var response = new Response
            {
                SurveyId = surveyId,
                UserId = userId,
                Answers = JsonSerializer.Serialize(req.Answers),
                IpAddress = HttpContext.Connection.RemoteIpAddress?.ToString(),
                UserAgent = Request.Headers["User-Agent"].FirstOrDefault()
            };

            _db.Responses.Add(response);
            await _db.SaveChangesAsync();

            return CreatedAtAction(null, null, new { id = response.Id });
        }
    }

    public record AnswerDto(string QuestionId, object Value);
    public record SubmitResponseRequest(List<AnswerDto> Answers);
}