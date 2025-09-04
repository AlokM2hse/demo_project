

import React, { useState, useMemo } from 'react';

import  FilterComponent from "@/controllers/nvqs/FilterComponent"
import  DataTableComponent from "@/controllers/nvqs/DataTableComponent"
import { nvqLevel3 } from '../../models/data/nvqData';



function NVQLevel3() {
  const [filterText, setFilterText] = useState('');
  
  const filteredItems = nvqLevel3.filter(item => {
    const lowercasedFilter = filterText.toLowerCase();
    return Object.keys(item).some(key =>
      item[key] && item[key].toString().toLowerCase().includes(lowercasedFilter)
    );
  });

  const subHeaderComponentMemo = useMemo(() => {
    const handleClear = () => {
      if (filterText) {
        setFilterText('');
      }
    };

    return (
      <FilterComponent onFilter={e => setFilterText(e.target.value)} onClear={handleClear} filterText={filterText} />
    );
  }, [filterText]);

  return (
    <div className="bg-gray-100">
        <div className="bg-white shadow-lg rounded-lg p-5">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">NVQ Level 2 Data</h1>
          
          <div className="w-full sm:w-1/2 md:w-1/3 mb-4">
              {subHeaderComponentMemo}
          </div>

          <DataTableComponent data={filteredItems} />
        </div>
    </div>
  );
}

export default NVQLevel3;