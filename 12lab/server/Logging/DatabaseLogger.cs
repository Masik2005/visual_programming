using Microsoft.Extensions.Logging;
using Npgsql;
using System;

namespace server.Logging;

public class DatabaseLogger : ILogger
{
    private readonly string _categoryName;
    private readonly string _connectionString;

    public DatabaseLogger(string categoryName, string connectionString)
    {
        _categoryName = categoryName;
        _connectionString = connectionString;
    }

    public IDisposable BeginScope<TState>(TState state) => null;

    public bool IsEnabled(LogLevel logLevel) => logLevel >= LogLevel.Information;

    public void Log<TState>(LogLevel logLevel, EventId eventId, TState state, 
        Exception exception, Func<TState, Exception, string> formatter)
    {
        if (!IsEnabled(logLevel)) return;

        var message = formatter(state, exception);
        var httpContext = state as HttpContext;

        try
        {
            using var conn = new NpgsqlConnection(_connectionString);
            conn.Open();

            using var cmd = new NpgsqlCommand(
                "INSERT INTO logs (level, message, exception, source, route, http_method) " +
                "VALUES (@level, @message, @exception, @source, @route, @httpMethod)", conn);

            cmd.Parameters.AddWithValue("@level", logLevel.ToString());
            cmd.Parameters.AddWithValue("@message", message);
            cmd.Parameters.AddWithValue("@exception", exception?.ToString() ?? (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@source", _categoryName);
            cmd.Parameters.AddWithValue("@route", httpContext?.Request.Path);
            cmd.Parameters.AddWithValue("@httpMethod", httpContext?.Request.Method);
            
            cmd.ExecuteNonQuery();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Failed to write log to database: {ex.Message}");
        }
    }
}

public class DatabaseLoggerProvider : ILoggerProvider
{
    private readonly string _connectionString;

    public DatabaseLoggerProvider(string connectionString)
    {
        _connectionString = connectionString;
    }

    public ILogger CreateLogger(string categoryName)
    {
        return new DatabaseLogger(categoryName, _connectionString);
    }

    public void Dispose() { }
}