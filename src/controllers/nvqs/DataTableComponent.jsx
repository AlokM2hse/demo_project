// src/components/DataTableComponent.jsx

import React from "react";
import DataTable from "react-data-table-component";

// Default columns (optional, can be overridden by parent)
const defaultColumns = [
  {
    name: <strong className="text-lg">ID</strong>,
    selector: (row) => row._id || row.id, // works for Mongo (_id) or plain id
    sortable: true,
    width: "80px",
  },
  {
    name: <strong className="text-lg">Course Name</strong>,
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: <strong className="text-lg">Price</strong>,
    selector: (row) => `£${row.price}+VAT`,
    sortable: true,
    width: "120px",
  },
];

const DataTableComponent = ({ data, columns = defaultColumns }) => {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <DataTable
        columns={columns}
        data={data}
        pagination
        paginationPerPage={10}
        paginationRowsPerPageOptions={[10, 25, 50, 100]}
        responsive
        highlightOnHover
        pointerOnHover
        dense
        noDataComponent={
          <p className="p-4 text-gray-500">No categories found.</p>
        }
        customStyles={{
          headCells: {
            style: {
              backgroundColor: "#f8fafc",
              fontWeight: "600",
              fontSize: "14px",
            },
          },
          rows: {
            style: {
              fontSize: "14px",
              color: "#334155",
            },
          },
        }}
      />
    </div>
  );
};

export default DataTableComponent;
