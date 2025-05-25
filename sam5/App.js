import React, { useState, useEffect } from 'react';

// Компонент для отображения одного альбома
const Album = ({ album }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px' }}>
      <p><strong>User ID:</strong> {album.userId}</p>
      <p><strong>ID:</strong> {album.id}</p>
      <p><strong>Title:</strong> {album.title}</p>
    </div>
  );
};

// Основной компонент приложения
const App = () => {
  const [albums, setAlbums] = useState([]); // Состояние для хранения альбомов
  const [searchTerm, setSearchTerm] = useState(''); // Состояние для поиска
  const [sortBy, setSortBy] = useState('id'); // Состояние для сортировки

  // Загрузка данных с API
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/albums')
      .then(response => response.json())
      .then(data => setAlbums(data))
      .catch(error => console.error('Error fetching albums:', error));
  }, []);

  // Обработчик изменения поискового запроса
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  // Обработчик изменения сортировки
  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  // Фильтрация альбомов по полю title
  const filteredAlbums = albums.filter(album =>
    album.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Сортировка альбомов
  const sortedAlbums = filteredAlbums.sort((a, b) => {
    if (sortBy === 'userId') {
      return a.userId - b.userId;
    } else {
      return a.id - b.id;
    }
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>Albums</h1>
      {/* Поле для поиска */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={handleSearch}
          style={{ padding: '5px', marginRight: '10px' }}
        />
        {/* Выпадающий список для сортировки */}
        <select value={sortBy} onChange={handleSortChange} style={{ padding: '5px' }}>
          <option value="id">Sort by ID</option>
          <option value="userId">Sort by User ID</option>
        </select>
      </div>
      {/* Отображение альбомов */}
      <div>
        {sortedAlbums.map(album => (
          <Album key={album.id} album={album} />
        ))}
      </div>
    </div>
  );
};

export default App;