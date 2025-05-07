using server.Models;
using server.Repositories;
using server.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Postgres") 
    ?? "Host=localhost;Database=comments_db;Username=postgres;Password=12345678";

builder.Services.AddSingleton<ICommentRepository>(_ => 
    new PostgresCommentRepository(connectionString));
builder.Services.AddScoped<CommentService>();



builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy => policy
            .WithOrigins("http://localhost:3000") 
            .AllowAnyMethod()
            .AllowAnyHeader());
});

var app = builder.Build();

app.UseCors("AllowReactApp");

app.MapGet("/comments", (CommentService service) =>
{
    return Results.Ok(service.GetAllComments());
});

app.MapGet("/comments/{id}", (int id, CommentService service) =>
{
    var comment = service.GetCommentById(id);
    return comment is not null ? Results.Ok(comment) : Results.NotFound();
});

app.MapPost("/comments", (Comment comment, CommentService service) =>
{
    var createdComment = service.AddComment(comment);
    return Results.Created($"/comments/{createdComment.Id}", createdComment);
});

app.MapPatch("/comments/{id}", (int id, Comment comment, CommentService service) =>
{
    var updatedComment = service.UpdateComment(id, comment);
    return updatedComment is not null ? Results.Ok(updatedComment) : Results.NotFound();
});

app.MapDelete("/comments/{id}", (int id, CommentService service) =>
{
    var isDeleted = service.DeleteComment(id);
    return isDeleted ? Results.NoContent() : Results.NotFound();
});

app.MapGet("/", () => "Comment API is running! Use /comments endpoints.");

app.Run();