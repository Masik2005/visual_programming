import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from './BookCard';
import SearchAndSort from './SearchAndSort';

const App = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    axios.get('https://fakeapi.extendsclass.com/books')
      .then(response => {
        const booksData = response.data;
        const booksWithCovers = booksData.map(book => {
          return axios.get(`https://www.googleapis.com/books/v1/volumes?q=isbn:${book.isbn}`)
            .then(coverResponse => {
              const cover = coverResponse.data.items?.[0]?.volumeInfo?.imageLinks?.thumbnail || null;
              return { ...book, cover };
            })
            .catch(() => {
              return { ...book, cover: null };
            });
        });
        Promise.all(booksWithCovers).then(books => {
          setBooks(books);
          setFilteredBooks(books);
        });
      })
      .catch(error => {
        console.error('Ошибка при загрузке данных:', error);
      });
  }, []);

  const handleSearch = (term) => {
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(term.toLowerCase()) ||
      book.authors.join(', ').toLowerCase().includes(term.toLowerCase())
    );
    setFilteredBooks(filtered);
  };

  const handleSort = (field, order) => {
    const sorted = [...filteredBooks].sort((a, b) => {
      if (a[field] < b[field]) return order === 'asc' ? -1 : 1;
      if (a[field] > b[field]) return order === 'asc' ? 1 : -1;
      return 0;
    });
    setFilteredBooks(sorted);
  };

  return (
    <div>
      <SearchAndSort onSearch={handleSearch} onSort={handleSort} />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredBooks.map(book => (
          <BookCard
            key={book.id}
            title={book.title}
            authors={book.authors}
            cover={book.cover}
          />
        ))}
      </div>
    </div>
  );
};

export default App;