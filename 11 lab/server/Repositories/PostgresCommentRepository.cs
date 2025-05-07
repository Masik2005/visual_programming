#nullable enable
using System.Collections.Generic;
using server.Models;
using Npgsql;

namespace server.Repositories;

public class PostgresCommentRepository : ICommentRepository
{
    private readonly string _connectionString;

    public PostgresCommentRepository(string connectionString)
    {
        _connectionString = connectionString;
        
        TestConnection();
    }

    private void TestConnection()
    {
        using var conn = new NpgsqlConnection(_connectionString);
        conn.Open(); 
    }

    public IEnumerable<Comment> GetAll()
    {
        var comments = new List<Comment>();
        
        using (var conn = new NpgsqlConnection(_connectionString))
        {
            conn.Open();
            using (var cmd = new NpgsqlCommand("SELECT * FROM comments ORDER BY id", conn))
            using (var reader = cmd.ExecuteReader())
            {
                while (reader.Read())
                {
                    comments.Add(new Comment
                    {
                        Id = reader.GetInt32(0),
                        Name = reader.GetString(1),
                        Email = reader.GetString(2),
                        Body = reader.GetString(3)
                    });
                }
            }
        }
        
        return comments;
    }

    public Comment? GetById(int id)
    {
        using (var conn = new NpgsqlConnection(_connectionString))
        {
            conn.Open();
            using (var cmd = new NpgsqlCommand("SELECT * FROM comments WHERE id = @id", conn))
            {
                cmd.Parameters.AddWithValue("@id", id);
                
                using (var reader = cmd.ExecuteReader())
                {
                    if (reader.Read())
                    {
                        return new Comment
                        {
                            Id = reader.GetInt32(0),
                            Name = reader.GetString(1),
                            Email = reader.GetString(2),
                            Body = reader.GetString(3)
                        };
                    }
                }
            }
        }
        
        return null;
    }

    public Comment Add(Comment comment)
    {
        using (var conn = new NpgsqlConnection(_connectionString))
        {
            conn.Open();
            using (var cmd = new NpgsqlCommand(
                "INSERT INTO comments (name, email, body) VALUES (@name, @email, @body) RETURNING id", 
                conn))
            {
                cmd.Parameters.AddWithValue("@name", comment.Name);
                cmd.Parameters.AddWithValue("@email", comment.Email);
                cmd.Parameters.AddWithValue("@body", comment.Body);
                
                var newId = (int)cmd.ExecuteScalar()!;
                comment.Id = newId; // ID будет автоматически сгенерирован PostgreSQL
            }
        }
        
        return comment;
    }

    public Comment? Update(int id, Comment comment)
    {
        using (var conn = new NpgsqlConnection(_connectionString))
        {
            conn.Open();
            using (var cmd = new NpgsqlCommand(
                "UPDATE comments SET name = @name, email = @email, body = @body WHERE id = @id RETURNING *", 
                conn))
            {
                cmd.Parameters.AddWithValue("@id", id);
                cmd.Parameters.AddWithValue("@name", comment.Name);
                cmd.Parameters.AddWithValue("@email", comment.Email);
                cmd.Parameters.AddWithValue("@body", comment.Body);
                
                using (var reader = cmd.ExecuteReader())
                {
                    if (reader.Read())
                    {
                        return new Comment
                        {
                            Id = reader.GetInt32(0),
                            Name = reader.GetString(1),
                            Email = reader.GetString(2),
                            Body = reader.GetString(3)
                        };
                    }
                }
            }
        }
        
        return null;
    }

    public bool Delete(int id)
    {
        using (var conn = new NpgsqlConnection(_connectionString))
        {
            conn.Open();
            using (var cmd = new NpgsqlCommand("DELETE FROM comments WHERE id = @id", conn))
            {
                cmd.Parameters.AddWithValue("@id", id);
                return cmd.ExecuteNonQuery() > 0;
            }
        }
    }
}
