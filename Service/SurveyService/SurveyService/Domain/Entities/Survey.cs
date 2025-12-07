using System;
using System.Collections.Generic;

namespace SurveyService.Domain.Entities
{
    public class Survey
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Title { get; set; } = null!;
        public string? Description { get; set; }
        public string CreatorId { get; set; } = null!;
        public string Status { get; set; } = "Draft";
        public bool AllowAnonymous { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string Questions { get; set; } = null!; // JSON string
        public string? Settings { get; set; } // JSON string
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation
        public User? Creator { get; set; }
    }
}