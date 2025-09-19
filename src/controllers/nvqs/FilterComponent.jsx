// src/components/FilterComponent.jsx

import React from 'react';

const FilterComponent = ({ filterText, onFilter, onClear,placeholder }) => (
  <div className="relative">
    <input
      id="search"
      type="text"
      placeholder={placeholder}
      aria-label="Search Input"
      value={filterText}
      onChange={onFilter}
      className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
    {filterText &&
    <button 
      type="button" 
      onClick={onClear} 
      className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
    >
      X
    </button>}
  </div>
);

export default FilterComponent;