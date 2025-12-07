using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SurveyService.Domain.Entities;
using SurveyService.Persistence;
using System.Security.Claims;
using System.Text.Json;

namespace SurveyService.Controllers
{
    [Route("api/v1/surveys")]
    [ApiController]
    [Authorize]
    public class SurveysController : ControllerBase
    {
        private readonly SurveyDbContext _db;

        public SurveysController(SurveyDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var surveys = await _db.Surveys.AsNoTracking()
                .Select(s => new SurveySummaryDto(s.Id, s.Title, s.Description, s.CreatorId, s.Status, s.AllowAnonymous, s.StartDate, s.EndDate))
                .ToListAsync();
            return Ok(surveys);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(string id)
        {
            var s = await _db.Surveys.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
            if (s == null) return NotFound();

            // Return questions and settings as JSON objects
            object questions = null;
            object settings = null;
            try { questions = JsonSerializer.Deserialize<object>(s.Questions); } catch { questions = s.Questions; }
            try { settings = s.Settings == null ? null : JsonSerializer.Deserialize<object>(s.Settings); } catch { settings = s.Settings; }

            var dto = new SurveyDetailDto(s.Id, s.Title, s.Description, s.CreatorId, s.Status, s.AllowAnonymous, s.StartDate, s.EndDate, questions, settings, s.CreatedAt, s.UpdatedAt);
            return Ok(dto);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateSurveyRequest req)
        {
            var userId = User.FindFirstValue("id");
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var survey = new Survey
            {
                Title = req.Title,
                Description = req.Description,
                CreatorId = userId,
                Status = "Draft",
                AllowAnonymous = req.AllowAnonymous,
                StartDate = req.StartDate,
                EndDate = req.EndDate,
                Questions = JsonSerializer.Serialize(req.Questions),
                Settings = req.Settings == null ? null : JsonSerializer.Serialize(req.Settings)
            };

            _db.Surveys.Add(survey);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = survey.Id }, new { id = survey.Id });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(string id, [FromBody] UpdateSurveyRequest req)
        {
            var survey = await _db.Surveys.FirstOrDefaultAsync(s => s.Id == id);
            if (survey == null) return NotFound();

            var userId = User.FindFirstValue("id");
            var role = User.FindFirstValue(ClaimTypes.Role);
            if (survey.CreatorId != userId && role != "Admin") return Forbid();

            survey.Title = req.Title ?? survey.Title;
            survey.Description = req.Description ?? survey.Description;
            survey.AllowAnonymous = req.AllowAnonymous ?? survey.AllowAnonymous;
            survey.StartDate = req.StartDate ?? survey.StartDate;
            survey.EndDate = req.EndDate ?? survey.EndDate;
            if (req.Questions != null) survey.Questions = JsonSerializer.Serialize(req.Questions);
            if (req.Settings != null) survey.Settings = JsonSerializer.Serialize(req.Settings);
            survey.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            var survey = await _db.Surveys.FirstOrDefaultAsync(s => s.Id == id);
            if (survey == null) return NotFound();

            var userId = User.FindFirstValue("id");
            var role = User.FindFirstValue(ClaimTypes.Role);
            if (survey.CreatorId != userId && role != "Admin") return Forbid();

            _db.Surveys.Remove(survey);
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("{id}/publish")]
        public async Task<IActionResult> Publish(string id)
        {
            var survey = await _db.Surveys.FirstOrDefaultAsync(s => s.Id == id);
            if (survey == null) return NotFound();

            var userId = User.FindFirstValue("id");
            var role = User.FindFirstValue(ClaimTypes.Role);
            if (survey.CreatorId != userId && role != "Admin") return Forbid();

            survey.Status = "Published";
            survey.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("{id}/close")]
        public async Task<IActionResult> Close(string id)
        {
            var survey = await _db.Surveys.FirstOrDefaultAsync(s => s.Id == id);
            if (survey == null) return NotFound();

            var userId = User.FindFirstValue("id");
            var role = User.FindFirstValue(ClaimTypes.Role);
            if (survey.CreatorId != userId && role != "Admin") return Forbid();

            survey.Status = "Closed";
            survey.UpdatedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }

    // DTOs
    public record SurveySummaryDto(string Id, string Title, string? Description, string CreatorId, string Status, bool AllowAnonymous, DateTime? StartDate, DateTime? EndDate);
    public record SurveyDetailDto(string Id, string Title, string? Description, string CreatorId, string Status, bool AllowAnonymous, DateTime? StartDate, DateTime? EndDate, object Questions, object? Settings, DateTime CreatedAt, DateTime UpdatedAt);

    public record CreateSurveyRequest(string Title, string? Description, bool AllowAnonymous, object Questions, object? Settings, DateTime? StartDate, DateTime? EndDate);
    public record UpdateSurveyRequest(string? Title, string? Description, bool? AllowAnonymous, object? Questions, object? Settings, DateTime? StartDate, DateTime? EndDate);
}