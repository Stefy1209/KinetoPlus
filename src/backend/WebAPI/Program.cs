using Microsoft.EntityFrameworkCore;
using Scalar.AspNetCore;
using WebAPI.Data;
using WebAPI.Endpoints;
using WebAPI.Repositories;
using WebAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddDbContext<KinetoPlusDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("KinetoPlus")));
builder.Services.AddScoped<IClinicRepository, ClinicRepository>();
builder.Services.AddScoped<IClinicService, ClinicService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();

    // Artificial clinics, the same as in the frontend. Production starts with an empty table.
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<KinetoPlusDbContext>();
    if (!context.Clinics.Any())
    {
        context.Clinics.AddRange(
            new("Activ Kineto", "Strada Exemplu 12", "Cluj-Napoca", "0700 000 001", "contact@activ-kineto.example", "https://activ-kineto.example"),
            new("Centrul Mișcarea", "Bulevardul Exemplu 45", "București", "0700 000 002", "contact@miscarea.example", null),
            new("Echilibru Fizioterapie", "Strada Model 7", "Timișoara", "0700 000 003", null, "https://echilibru.example"),
            new("Kineto Vital", "Strada Test 103", "București", null, "contact@kineto-vital.example", "https://kineto-vital.example"),
            new("Pas cu Pas Recuperare", "Aleea Exemplu 3", "Iași", "0700 000 005", null, null),
            new("Reabilitare Carpați", "Strada Model 28", "Brașov", "0700 000 006", "contact@reabilitare-carpati.example", "https://reabilitare-carpati.example"));
        context.SaveChanges();
    }
}

app.UseHttpsRedirection();

app.MapClinicEndpoints();

app.Run();
