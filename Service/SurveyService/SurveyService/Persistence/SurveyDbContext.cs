using Microsoft.EntityFrameworkCore;
using SurveyService.Domain.Entities;

namespace SurveyService.Persistence
{
    public class SurveyDbContext : DbContext
    {
        public DbSet<User> Users => Set<User>();
        public DbSet<Survey> Surveys => Set<Survey>();
        public DbSet<Response> Responses => Set<Response>();
        public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

        public SurveyDbContext(DbContextOptions<SurveyDbContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>(b =>
            {
                b.HasKey(u => u.Id);
                b.HasIndex(u => u.UserName).IsUnique();
            });

            modelBuilder.Entity<Survey>(b =>
            {
                b.HasKey(s => s.Id);
                b.Property(s => s.Questions).HasColumnType("JSON");
                b.Property(s => s.Settings).HasColumnType("JSON");
                b.HasIndex(s => s.CreatorId).HasDatabaseName("idx_surveys_creator");
                b.HasIndex(s => s.Status).HasDatabaseName("idx_surveys_status");
            });

            modelBuilder.Entity<Response>(b =>
            {
                b.HasKey(r => r.Id);
                b.Property(r => r.Answers).HasColumnType("JSON");
                b.HasIndex(r => r.SurveyId).HasDatabaseName("idx_responses_survey");
            });

            modelBuilder.Entity<RefreshToken>(b =>
            {
                b.HasKey(t => t.Id);
            });
        }
    }
}