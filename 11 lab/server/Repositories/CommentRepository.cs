#nullable enable

using System.Collections.Generic;
using server.Models;

namespace server.Repositories;

public interface ICommentRepository
{
    IEnumerable<Comment> GetAll();
    Comment? GetById(int id);
    Comment Add(Comment comment);
    Comment? Update(int id, Comment comment);
    bool Delete(int id);
}