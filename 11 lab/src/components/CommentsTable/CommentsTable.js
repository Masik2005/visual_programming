import React, { useState, useEffect } from 'react';
import { useOptimistic } from '../../hooks/useOptimistic';
import { 
  fetchComments, 
  addComment, 
  updateComment, 
  deleteComment 
} from '../../services/api';
import './CommentsTable.css';

const CommentsTable = () => {
  const [comments, loading, error, execute] = useOptimistic([]);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [newComment, setNewComment] = useState({
    name: '',
    email: '',
    body: ''
  });

  useEffect(() => {
    const loadComments = async () => {
      try {
        const data = await fetchComments();
        execute(() => Promise.resolve(data), () => data);
      } catch (err) {
        console.error('Error loading comments:', err);
      }
    };

    loadComments();
  }, [execute]);

  const handleRowClick = (id, event) => {
    if (event.target.closest('.selection-area')) {
      event.preventDefault();
      
      const newSelection = new Set(selectedRows);
      
      if (event.ctrlKey || event.metaKey) {
        if (newSelection.has(id)) {
          newSelection.delete(id);
        } else {
          newSelection.add(id);
        }
      } else {
        if (newSelection.has(id)) {
          newSelection.clear();
          newSelection.delete(id);
          newSelection.add(id);
        } else {
          newSelection.clear();
          newSelection.add(id);
        }
      }
      
      setSelectedRows(newSelection);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.name || !newComment.email || !newComment.body) return;

    const tempId = Date.now(); // Временный ID для оптимистичного обновления
    
    try {
      await execute(
        async () => {
          const response = await addComment(newComment);
          return [...comments, response]; // Добавляем реальный ответ от сервера
        },
        (currentComments) => [...currentComments, { ...newComment, id: tempId }]
      );
      setNewComment({ name: '', email: '', body: '' });
    } catch (err) {
      console.error('Error adding comment:', err);
    }
  };

  const handleUpdateComment = async (id, updatedFields) => {
    try {
      await execute(
        async () => {
          await updateComment({ id, ...updatedFields });
          return comments.map(comment => 
            comment.id === id ? { ...comment, ...updatedFields } : comment
          );
        },
        (currentComments) => currentComments.map(comment => 
          comment.id === id ? { ...comment, ...updatedFields } : comment
        )
      );
    } catch (err) {
      console.error('Error updating comment:', err);
    }
  };

  const handleDeleteComments = async () => {
    if (selectedRows.size === 0) return;

    const selectedIds = Array.from(selectedRows);
    
    try {
      await execute(
        async () => {
          await Promise.all(selectedIds.map(id => deleteComment(id)));
          return comments.filter(comment => !selectedIds.includes(comment.id));
        },
        (currentComments) => currentComments.filter(comment => !selectedIds.includes(comment.id))
      );
      setSelectedRows(new Set());
    } catch (err) {
      console.error('Error deleting comments:', err);
    }
  };

  // Функция для обработки двойного клика для редактирования
  const handleDoubleClick = (comment, field) => {
    const newValue = prompt(`Edit ${field}`, comment[field]);
    if (newValue !== null && newValue !== comment[field]) {
      handleUpdateComment(comment.id, { [field]: newValue });
    }
  };

  return (
    <div className="comments-app">
      <h1></h1>
      
      {error && (
        <div className="error">
          Error: {error.message}
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      )}
      
      <div className="controls">
        <div className="add-comment">
          <input
            type="text"
            placeholder="Name"
            value={newComment.name}
            onChange={(e) => setNewComment({...newComment, name: e.target.value})}
          />
          <input
            type="email"
            placeholder="Email"
            value={newComment.email}
            onChange={(e) => setNewComment({...newComment, email: e.target.value})}
          />
          <textarea
            placeholder="Body"
            value={newComment.body}
            onChange={(e) => setNewComment({...newComment, body: e.target.value})}
          />
          <button onClick={handleAddComment} disabled={loading}>
            {loading ? 'Adding...' : 'Add Comment'}
          </button>
        </div>
        
        <button 
          onClick={handleDeleteComments} 
          disabled={selectedRows.size === 0 || loading}
        >
          {loading ? 'Deleting...' : `Delete Selected (${selectedRows.size})`}
        </button>
      </div>
      
      <div className="table-container">
        {comments.length > 0 ? (
          <table className="comments-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Body</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comment) => (
                <tr 
                  key={comment.id}
                  className={selectedRows.has(comment.id) ? 'selected-row' : ''}
                  onClick={(e) => handleRowClick(comment.id, e)}
                >
                  <td 
                    className={`selection-area ${selectedRows.has(comment.id) ? 'selected-cell' : ''}`}
                  >
                    <div className="comment-id">{comment.id}</div>
                  </td>
                  <td onDoubleClick={() => handleDoubleClick(comment, 'name')}>
                    {comment.name}
                  </td>
                  <td onDoubleClick={() => handleDoubleClick(comment, 'email')}>
                    {comment.email}
                  </td>
                  <td onDoubleClick={() => handleDoubleClick(comment, 'body')}>
                    {comment.body}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="no-data">
            {loading ? 'Loading...' : 'No comments available'}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentsTable;