const BASE_URL = 'http://localhost:5137/comments'; 

export const fetchComments = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Failed to fetch comments');
  return await response.json();
};

export const addComment = async (comment) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    body: JSON.stringify(comment),
    headers: {
      'Content-type': 'application/json',
    },
  });
  if (!response.ok) throw new Error('Failed to add comment');
  return await response.json();
};

export const updateComment = async ({ id, ...comment }) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(comment),
    headers: {
      'Content-type': 'application/json',
    },
  });
  if (!response.ok) throw new Error('Failed to update comment');
  return await response.json();
};

export const deleteComment = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete comment');
  return id;
};