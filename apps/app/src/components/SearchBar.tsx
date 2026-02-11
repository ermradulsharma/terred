'use client';
import React, { useState } from 'react';
import { CiSearch } from 'react-icons/ci';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <div
      className={`mb-6 flex items-center border rounded-lg py-2 px-4 w-full max-w-md transition-colors ${
        isFocused ? 'border-blue-500 shadow-lg' : 'border-gray-300'
      }`}
    >
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search for products..."
        className="flex-grow outline-none text-gray-800 placeholder-gray-500"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <CiSearch className="text-gray-500" />
    </div>
  );
};

export default SearchBar;
