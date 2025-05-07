namespace server.Models;

public class Log
{
    public int Id { get; set; }
    public DateTime Timestamp { get; set; }
    public required string Level { get; set; }
    public required string Message { get; set; }
    public string? Exception { get; set; }
    public string? Source { get; set; }
    public string? Route { get; set; }
    public string? HttpMethod { get; set; }
    public string? UserId { get; set; }
} 