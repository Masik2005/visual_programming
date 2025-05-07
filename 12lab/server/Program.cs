using server.Models;
using Npgsql;
using server.Repositories;
using server.Services;
using server.Logging;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Postgres") 
    ?? "Host=localhost;Database=comments_db;Username=postgres;Password=12345678";
builder.Services.AddSingleton<NpgsqlConnection>(_ => 
    new NpgsqlConnection(connectionString));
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
var timer = new Timer(_ => 
{
    using var scope = app.Services.CreateScope();
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();
    using var cmd = new NpgsqlCommand(
        "DELETE FROM logs WHERE timestamp < NOW() - INTERVAL '30 days'", 
        conn);
    cmd.ExecuteNonQuery();
}, null, TimeSpan.Zero, TimeSpan.FromDays(1));
app.UseCors("AllowReactApp");
app.Use(async (context, next) =>
{
    var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
    logger.LogInformation($"Request: {context.Request.Method} {context.Request.Path}");
    await next(context);
});


app.MapGet("/comments", (CommentService service) =>
{
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();
    using var cmd = new NpgsqlCommand(
        "INSERT INTO logs (timestamp, level, message, route, http_method) " +
        "VALUES (@timestamp, @level, @message, @route, @http_method)",
        conn);
    cmd.Parameters.AddWithValue("@timestamp", DateTime.UtcNow);
    cmd.Parameters.AddWithValue("@level", "Info");
    cmd.Parameters.AddWithValue("@message", "Getting all comments");
    cmd.Parameters.AddWithValue("@route", "/comments");
    cmd.Parameters.AddWithValue("@http_method", "GET");
    cmd.ExecuteNonQuery();

    return Results.Ok(service.GetAllComments());
});

app.MapGet("/comments/{id}", (int id, CommentService service) =>
{
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();
    using var cmd = new NpgsqlCommand(
        "INSERT INTO logs (timestamp, level, message, route, http_method) " +
        "VALUES (@timestamp, @level, @message, @route, @http_method)",
        conn);
    cmd.Parameters.AddWithValue("@timestamp", DateTime.UtcNow);
    cmd.Parameters.AddWithValue("@level", "Info");
    cmd.Parameters.AddWithValue("@message", $"Getting comment with id {id}");
    cmd.Parameters.AddWithValue("@route", $"/comments/{id}");
    cmd.Parameters.AddWithValue("@http_method", "GET");
    cmd.ExecuteNonQuery();

    var comment = service.GetCommentById(id);
    return comment is not null ? Results.Ok(comment) : Results.NotFound();
});

app.MapPost("/comments", (Comment comment, CommentService service) =>
{
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();
    using var cmd = new NpgsqlCommand(
        "INSERT INTO logs (timestamp, level, message, route, http_method) " +
        "VALUES (@timestamp, @level, @message, @route, @http_method)",
        conn);
    cmd.Parameters.AddWithValue("@timestamp", DateTime.UtcNow);
    cmd.Parameters.AddWithValue("@level", "Info");
    cmd.Parameters.AddWithValue("@message", $"Creating new comment: {comment.Name}");
    cmd.Parameters.AddWithValue("@route", "/comments");
    cmd.Parameters.AddWithValue("@http_method", "POST");
    cmd.ExecuteNonQuery();

    var createdComment = service.AddComment(comment);
    return Results.Created($"/comments/{createdComment.Id}", createdComment);
});

app.MapPatch("/comments/{id}", (int id, Comment comment, CommentService service) =>
{
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();
    using var cmd = new NpgsqlCommand(
        "INSERT INTO logs (timestamp, level, message, route, http_method) " +
        "VALUES (@timestamp, @level, @message, @route, @http_method)",
        conn);
    cmd.Parameters.AddWithValue("@timestamp", DateTime.UtcNow);
    cmd.Parameters.AddWithValue("@level", "Info");
    cmd.Parameters.AddWithValue("@message", $"Updating comment with id {id}");
    cmd.Parameters.AddWithValue("@route", $"/comments/{id}");
    cmd.Parameters.AddWithValue("@http_method", "PATCH");
    cmd.ExecuteNonQuery();

    var updatedComment = service.UpdateComment(id, comment);
    return updatedComment is not null ? Results.Ok(updatedComment) : Results.NotFound();
});

app.MapDelete("/comments/{id}", (int id, CommentService service) =>
{
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();
    using var cmd = new NpgsqlCommand(
        "INSERT INTO logs (timestamp, level, message, route, http_method) " +
        "VALUES (@timestamp, @level, @message, @route, @http_method)",
        conn);
    cmd.Parameters.AddWithValue("@timestamp", DateTime.UtcNow);
    cmd.Parameters.AddWithValue("@level", "Info");
    cmd.Parameters.AddWithValue("@message", $"Deleting comment with id {id}");
    cmd.Parameters.AddWithValue("@route", $"/comments/{id}");
    cmd.Parameters.AddWithValue("@http_method", "DELETE");
    cmd.ExecuteNonQuery();

    var isDeleted = service.DeleteComment(id);
    return isDeleted ? Results.NoContent() : Results.NotFound();
});

app.MapGet("/api/logs", (string? level, string? search) =>
{
    using var conn = new NpgsqlConnection(connectionString);
    conn.Open();

    var query = "SELECT * FROM logs WHERE 1=1";
    var parameters = new List<NpgsqlParameter>();

    if (!string.IsNullOrEmpty(level))
    {
        query += " AND LOWER(level) = LOWER(@level)";
        parameters.Add(new NpgsqlParameter("@level", level));
    }

    if (!string.IsNullOrEmpty(search))
    {
        query += " AND message LIKE @search";
        parameters.Add(new NpgsqlParameter("@search", $"%{search}%"));
    }

    query += " ORDER BY timestamp DESC LIMIT 100";

    using var cmd = new NpgsqlCommand(query, conn);
    cmd.Parameters.AddRange(parameters.ToArray());

    var logs = new List<dynamic>();
    using var reader = cmd.ExecuteReader();
    while (reader.Read())
    {
        logs.Add(new
        {
            id = reader.GetInt32(0),
            timestamp = reader.GetDateTime(1),
            level = reader.GetString(2),
            message = reader.GetString(3),
            exception = reader.IsDBNull(4) ? null : reader.GetString(4),
            source = reader.IsDBNull(5) ? null : reader.GetString(5),
            route = reader.IsDBNull(6) ? null : reader.GetString(6),
            http_method = reader.IsDBNull(7) ? null : reader.GetString(7),
            user_id = reader.IsDBNull(8) ? null : reader.GetString(8)
        });
    }

    return Results.Ok(logs);
});

app.MapGet("/", () => "Comment API is running! Use /comments endpoints.");

app.Run();