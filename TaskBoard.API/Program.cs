using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using TaskBoard.Api.Data;
using TaskBoard.API.Models;
using TaskBoard.Api.Models;

var builder = WebApplication.CreateBuilder(args);

// Controller registrieren
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(
            new JsonStringEnumConverter<KanbanStatus>(
                allowIntegerValues: false));
    });

// Entity Framework konfigurieren
builder.Services.AddDbContext<TaskBoardDbContext>(options =>
    options.UseSqlite(
        builder.Configuration.GetConnectionString(
            "DefaultConnection")));

var app = builder.Build();

// Middleware
app.UseHttpsRedirection();

app.UseDefaultFiles();
app.UseStaticFiles();

// API-Endpunkte registrieren
app.MapControllers();

app.Run();