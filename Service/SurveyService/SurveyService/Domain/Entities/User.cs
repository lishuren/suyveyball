using System;

namespace SurveyService.Domain.Entities
{
    public class User
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string UserName { get; set; } = null!;
        public string? PasswordHash { get; set; }
        public string? WeChatOpenId { get; set; }
        public string? WeChatUnionId { get; set; }
        public string? NickName { get; set; }
        public string? AvatarUrl { get; set; }
        public string Role { get; set; } = "User";
        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}