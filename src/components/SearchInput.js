// frontend/src/components/SearchInput.js
import React, { useState } from 'react';

const SearchInput = ({ onSearch, placeholder = "Search projects..." }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <section className="search-input">
      <form onSubmit={handleSubmit}>
        <div className="search-group">
          <input
            type="text"
            value={searchTerm}
            onChange={handleChange}
            placeholder={placeholder}
            className="search-field"
          />
          <button type="submit">Search</button>
        </div>
      </form>
    </section>
  );
};

export default SearchInput;