import React, { useState } from 'react';

const SearchAndSort = ({ onSearch, onSort }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('title');
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  const handleSortChange = (e) => {
    const field = e.target.value;
    setSortField(field);
    onSort(field, sortOrder);
  };

  const handleOrderChange = (e) => {
    const order = e.target.value;
    setSortOrder(order);
    onSort(sortField, order);
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Поиск по названию или автору"
        value={searchTerm}
        onChange={handleSearchChange}
        style={{ marginRight: '10px' }}
      />
      <select value={sortField} onChange={handleSortChange}>
        <option value="title">Название</option>
        <option value="authors">Автор</option>
      </select>
      <select value={sortOrder} onChange={handleOrderChange}>
        <option value="asc">По возрастанию</option>
        <option value="desc">По убыванию</option>
      </select>
    </div>
  );
};

export default SearchAndSort;