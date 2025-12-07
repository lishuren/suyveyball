This folder will contain EF Core migrations. Use the following commands to create migrations and update the database:

# Create a migration
dotnet ef migrations add InitialCreate --project SurveyService --startup-project SurveyService

# Apply migrations
dotnet ef database update --project SurveyService --startup-project SurveyService

Make sure the dotnet-ef tool is installed:

dotnet tool install --global dotnet-ef
