# Survey Platform – Complete Backend Design Document  
**Single Markdown File – Ready for Implementation**  
**Version**: 3.0 (Final – SQLite-First, Production-Ready)  
**Date**: December 2025  
**Author**: Your Team  

---

## 1. Project Overview

A full-featured survey platform with:

- React SPA (Material UI) – for respondents  
- Admin Analysis Dashboard  
- .NET 10 C# Backend API  
- Dual login: WeChat QR code scan + Username/Password  
- Supports 15+ modern question types  
- Built for rapid prototyping first, easy scaling later  

---

## 2. Technology Stack (MVP-First)

| Layer                | Technology                              | Reason / Notes                              |
|----------------------|-----------------------------------------|---------------------------------------------|
| Runtime              | .NET 10 (C# 13)                         | Latest LTS                                  |
| Framework            | ASP.NET Core Web API                    | Minimal APIs or Controllers                 |
| Database (Now)       | **SQLite** (single file)                | Zero setup – perfect for MVP & early prod   |
| Database (Later)     | MySQL 8.0+ / PostgreSQL                 | One-line switch when scaling                |
| ORM                  | Entity Framework Core 9                 | Code-first, full JSON support               |
| Auth                 | JWT + Refresh Tokens + Identity         | Secure & standard                           |
| WeChat Login         | Official Account QR Code (扫码登录)      | Most common in China                        |
| API Docs             | Swashbuckle → Swagger UI                | Auto-generated OpenAPI                      |
| Background Jobs      | Hangfire (add later)                    | For exports, notifications                  |
| File Storage         | Local → MinIO / Azure Blob later        |                                             |

**You can go from zero to live demo in < 48 hours with this stack.**

---

## 3. Database – SQLite (Current & Recommended)

### Connection String (Development)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Filename=./survey.db;Cache=Shared"
  }
}
Full SQLite Schema (Auto-created by EF Core)
SQLPRAGMA foreign_keys = ON;

-- Users (WeChat + normal users)
CREATE TABLE Users (
    Id            TEXT PRIMARY KEY,        -- Guid string
    UserName      TEXT NOT NULL UNIQUE,
    PasswordHash  TEXT,
    WeChatOpenId  TEXT UNIQUE,
    WeChatUnionId TEXT,
    NickName      TEXT,
    AvatarUrl     TEXT,
    Role          TEXT DEFAULT 'User',    -- User | Admin
    IsActive      INTEGER DEFAULT 1,
    CreatedAt     TEXT DEFAULT (datetime('now')),
    UpdatedAt     TEXT DEFAULT (datetime('now'))
);

-- Surveys
CREATE TABLE Surveys (
    Id             TEXT PRIMARY KEY,
    Title          TEXT NOT NULL,
    Description    TEXT,
    CreatorId      TEXT NOT NULL,
    Status         TEXT DEFAULT 'Draft',       -- Draft | Published | Closed
    AllowAnonymous INTEGER DEFAULT 0,
    StartDate      TEXT,
    EndDate        TEXT,
    Questions      TEXT NOT NULL,              -- JSON string
    Settings       TEXT,                        -- JSON (theme, logic, etc.)
    CreatedAt      TEXT DEFAULT (datetime('now')),
    UpdatedAt      TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (CreatorId) REFERENCES Users(Id)
);

-- Responses
CREATE TABLE Responses (
    Id          TEXT PRIMARY KEY,
    SurveyId    TEXT NOT NULL,
    UserId      TEXT NULL,                   -- NULL = anonymous
    Answers     TEXT NOT NULL,               -- JSON array
    IpAddress   TEXT,
    UserAgent   TEXT,
    SubmittedAt TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (SurveyId) REFERENCES Surveys(Id) ON DELETE CASCADE,
    FOREIGN KEY (UserId) REFERENCES Users(Id)
);

-- Refresh Tokens
CREATE TABLE RefreshTokens (
    Id         INTEGER PRIMARY KEY AUTOINCREMENT,
    UserId     TEXT NOT NULL,
    Token      TEXT NOT NULL,
    ExpiresAt  TEXT NOT NULL,
    CreatedAt  TEXT DEFAULT (datetime('now')),
    RevokedAt  TEXT NULL,
    FOREIGN KEY (UserId) REFERENCES Users(Id)
);

-- Indexes (critical for performance)
CREATE INDEX idx_responses_survey ON Responses(SurveyId);
CREATE INDEX idx_surveys_creator  ON Surveys(CreatorId);
CREATE INDEX idx_surveys_status   ON Surveys(Status);

4. Entity Framework Core DbContext (SQLite Ready)
C#public class SurveyDbContext : DbContext
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Survey> Surveys => Set<Survey>();
    public DbSet<Response> Responses => Set<Response>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    public SurveyDbContext(DbContextOptions<SurveyDbContext> options) : base(options) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // JSON columns (SQLite stores as TEXT, EF Core serializes)
        modelBuilder.Entity<Survey>()
            .Property(s => s.Questions)
            .HasColumnType("JSON");

        modelBuilder.Entity<Survey>()
            .Property(s => s.Settings)
            .HasColumnType("JSON");

        modelBuilder.Entity<Response>()
            .Property(r => r.Answers)
            .HasColumnType("JSON");
    }
}

5. Complete API Specification (OpenAPI Ready)
Base URL: https://localhost:7001/api/v1
5.1 Authentication APIs



































MethodEndpointDescriptionPOST/api/v1/auth/loginUsername + passwordPOST/api/v1/auth/wechat/qrGenerate WeChat QRGET/api/v1/auth/wechat/status/{ticket}Poll login statusPOST/api/v1/auth/refreshRefresh JWTPOST/api/v1/auth/logoutRevoke token
POST /auth/login
JSON{ "userName": "admin", "password": "P@ssw0rd123" }
Success Response
JSON{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "a1b2c3d4-...",
  "expiresIn": 3600,
  "user": { "id": "usr_001", "userName": "admin", "role": "Admin" }
}
WeChat QR Flow Example
JSON// GET /auth/wechat/qr
{
  "ticket": "wx_1733667890",
  "qrCodeUrl": "https://mp.weixin.qq.com/cgi-bin/showqrcode?ticket=...",
  "expiresInSeconds": 1800
}
5.2 Survey Management APIs













































MethodEndpointAuthGET/api/v1/surveysRequiredGET/api/v1/surveys/{id}RequiredPOST/api/v1/surveysRequiredPUT/api/v1/surveys/{id}CreatorDELETE/api/v1/surveys/{id}CreatorPOST/api/v1/surveys/{id}/publishCreatorPOST/api/v1/surveys/{id}/closeCreator
Create Survey (POST /surveys)
JSON{
  "title": "2025 Customer Satisfaction",
  "description": "Help us improve",
  "allowAnonymous": true,
  "settings": { "showProgressBar": true },
  "questions": [
    {
      "id": "q1",
      "type": "single_choice",
      "text": "How satisfied are you?",
      "required": true,
      "options": ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied"]
    },
    {
      "id": "q2",
      "type": "rating",
      "text": "Rate us 1-10",
      "required": true,
      "min": 1,
      "max": 10
    },
    {
      "id": "q3",
      "type": "textarea",
      "text": "Comments?",
      "required": false
    },
    {
      "id": "q4",
      "type": "matrix",
      "text": "Rate these aspects",
      "rows": ["Speed", "Quality", "Support"],
      "columns": ["Excellent", "Good", "Fair", "Poor"]
    }
  ]
}
5.3 Supported Question Types
textsingle_choice, multiple_choice, text, textarea, rating, matrix,
dropdown, yes_no, date, time, slider, ranking, nps, file_upload,
email, phone, number, address
5.4 Submit Response
httpPOST /api/v1/responses/{surveyId}
JSON{
  "answers": [
    { "questionId": "q1", "value": "Very Satisfied" },
    { "questionId": "q2", "value": 9 },
    { "questionId": "q3", "value": "Great job!" },
    { "questionId": "q4", "value": { "Speed": "Excellent", "Quality": "Good" } }
  ]
}
5.5 Admin & Analytics APIs (Role = Admin)





















EndpointDescriptionGET /api/v1/admin/surveys/{id}/statsFull analyticsGET /api/v1/admin/export/{id}?format=csvExport to CSV/ExcelGET /api/v1/admin/usersList all users
Stats Example
JSON{
  "totalResponses": 1250,
  "completionRate": 94.8,
  "stats": [
    {
      "questionId": "q1",
      "type": "single_choice",
      "data": { "Very Satisfied": 720, "Satisfied": 400, ... }
    }
  ]
}

6. Recommended Project Structure
textSurveyBackend/
├── src/
│   ├── Survey.Api/               → Controllers, Program.cs, Swagger
│   ├── Survey.Application/       → DTOs, Services, Commands/Queries
│   ├── Survey.Domain/            → Entities, Value Objects
│   ├── Survey.Infrastructure/    → EF Core, Repositories, WeChatClient
│   └── Survey.Persistence/       → DbContext, Migrations
├── tests/
│   ├── UnitTests/
│   └── IntegrationTests/
├── survey.db                     ← Created on first run
├── appsettings.json
├── appsettings.Development.json
├── docker-compose.yml            (optional)
└── Survey.sln

7. How to Start Development Right Now
Bash# 1. Clone repo
git clone https://github.com/yourteam/survey-backend.git
cd survey-backend

# 2. Run (creates survey.db automatically)
dotnet run --project src/Survey.Api

# 3. First time only – create DB
dotnet ef database update --project src/Survey.Persistence

# 4. Open Swagger
https://localhost:7001/swagger
You now have a complete, working backend with login, surveys, and analytics.

8. Future: Switch to MySQL (When You Have Real Traffic)
Only change one line in appsettings.Production.json:
JSON"DefaultConnection": "Server=mysql;Database=survey_db;Uid=root;Pwd=secret;"
Then run:
Bashdotnet ef database update