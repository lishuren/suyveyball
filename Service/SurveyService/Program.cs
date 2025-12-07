using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SurveyService.Persistence;
using SurveyService.Domain.Entities;
using Microsoft.AspNetCore.Identity;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddOpenApi();

// Configuration
var configuration = builder.Configuration;
var connectionString = configuration.GetConnectionString("DefaultConnection") ?? "Filename=./survey.db;Cache=Shared";

// EF DbContext
builder.Services.AddDbContext<SurveyDbContext>(options =>
    options.UseSqlite(connectionString));

// Simple password hasher
builder.Services.AddSingleton<IPasswordHasher<User>, PasswordHasher<User>>();

// JWT settings - for demo use, read from config or environment in real deployments
var jwtKey = configuration["Jwt:Key"] ?? "VerySecretKey_For_Demo_ChangeMe";
var jwtIssuer = configuration["Jwt:Issuer"] ?? "SurveyService";
var keyBytes = Encoding.UTF8.GetBytes(jwtKey);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = false,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtIssuer,
        IssuerSigningKey = new SymmetricSecurityKey(keyBytes)
    };
});

builder.Services.AddAuthorization();

// Minimal Jwt service
builder.Services.AddSingleton<JwtService>(new JwtService(jwtKey, jwtIssuer));

var app = builder.Build();

// Apply EF migrations and seed admin
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SurveyDbContext>();
    // Apply migrations instead of EnsureCreated so we use explicit migrations
    db.Database.Migrate();

    if (!db.Users.Any(u => u.UserName == "admin"))
    {
        var hasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<User>>();
        var admin = new User
        {
            UserName = "admin",
            Role = "Admin",
            NickName = "Administrator"
        };
        admin.PasswordHash = hasher.HashPassword(admin, "P@ssw0rd123");
        db.Users.Add(admin);
        db.SaveChanges();
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

// JwtService implementation
public class JwtService
{
    private readonly string _key;
    private readonly string _issuer;

    public JwtService(string key, string issuer)
    {
        _key = key;
        _issuer = issuer;
    }

    public string GenerateToken(string userId, string userName, string role, int expiresMinutes = 60)
    {
        var tokenHandler = new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler();
        var key = Encoding.UTF8.GetBytes(_key);
        var claims = new[] {
            new System.Security.Claims.Claim("id", userId),
            new System.Security.Claims.Claim(System.Security.Claims.ClaimTypes.Name, userName),
            new System.Security.Claims.Claim(System.Security.Claims.ClaimTypes.Role, role)
        };

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new System.Security.Claims.ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddMinutes(expiresMinutes),
            Issuer = _issuer,
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
    }
}
