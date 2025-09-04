// src/components/DataTableComponent.jsx

import React from 'react';
import DataTable from 'react-data-table-component';

// Define the columns for the table
const columns = [
  {
    name: <strong className='text-lg'>ID</strong>,   // 👈 bold
    selector: row => row.id,
    sortable: true,
    width: '80px',
  },
  {
    name: <strong className='text-lg'>Course Name</strong>,  // 👈 bold
    selector: row => row.name,
    sortable: true,
    // width: '700px',
  },
  {
    name: <strong className='text-lg'>Price</strong>,  // 👈 bold
    selector: row => `£${row.price}+VAT`,
    sortable: true,
    width: '100px',
  },
];

const DataTableComponent = ({ data }) => {
  return (
    <div className="border w-full border-gray-200 rounded-lg overflow-hidden">
      <DataTable
        columns={columns}
        data={data}
        pagination
        paginationPerPage={15}
        paginationRowsPerPageOptions={[15, 30, 50, 100]}
        responsive
        highlightOnHover
        pointerOnHover
      />
    </div>
  );
};

export default DataTableComponent;
