using System;

namespace SurveyService.Domain.Entities
{
    public class Response
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string SurveyId { get; set; } = null!;
        public string? UserId { get; set; }
        public string Answers { get; set; } = null!; // JSON array
        public string? IpAddress { get; set; }
        public string? UserAgent { get; set; }
        public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;

        // Navigation
        public Survey? Survey { get; set; }
        public User? User { get; set; }
    }
}