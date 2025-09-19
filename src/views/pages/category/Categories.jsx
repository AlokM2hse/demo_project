import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Tooltip } from "@mui/material";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import DataTableComponent from "../../../controllers/nvqs/DataTableComponent";
import FilterComponent from "@/controllers/nvqs/FilterComponent";
import { paths } from "../../../models/data/drwerItems";
import {
  deleteCategory,
  fetchCategories,
} from "../../../store/services/categoryService";
import LinearLoader from "../../components/LinearLoader";
import ErrorDisplay from "../../components/ErrorDisplay";

function CategoriesListPage() {
  const [filterText, setFilterText] = useState("");
  const dispatch = useDispatch();
  const { error, items, loading } = useSelector((state) => state.categories);

  const deleteItems = useCallback(
  async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      await dispatch(deleteCategory(id)).unwrap(); 
      dispatch(fetchCategories()); 
    }
  },
  [dispatch]
);

  const columns = [
    {
      name: <strong className="text-md md:text-lg">Sr.no</strong>,
      selector: (row, index) => index + 1,
      sortable: true,
      width: "100px",
    },
    {
      name: <strong className="text-md md:text-lg">Category Name</strong>,
      selector: (row) => row.name,
      sortable: true,
      wrap: true,
      width: "250px",
    },
    {
      name: <strong className="text-md md:text-lg">Description</strong>,
      selector: (row) => row.description || "---",
      sortable: true,
      wrap: true,
    },
    {
      name: <strong className="text-md md:text-lg">Actions</strong>,
      cell: (row) => (
        <div className="flex space-x-3 md:space-x-6 py-2">
          {/* Edit Button */}
          <Tooltip title="Edit Category">
            <Link
              to={`${paths.category.edit}/${row._id}`}
              className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200 transition"
            >
              <FaEdit size={14} />
            </Link>
          </Tooltip>

          {/* Delete Button */}
          <Tooltip title="Delete Category">
            <button
              onClick={() => deleteItems(row._id)}
              className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
            >
              <FaTrash size={14} />
            </button>
          </Tooltip>
        </div>
      ),
    },
  ];

  // 🔥 Search Filter
  const filteredItems =
    items?.filter((item) => {
      const lowercasedFilter = filterText.toLowerCase();
      return Object.keys(item).some(
        (key) =>
          item[key] &&
          item[key].toString().toLowerCase().includes(lowercasedFilter)
      );
    }) || [];

  const subHeaderCategories = useMemo(() => {
    const handleClear = () => setFilterText("");
    return (
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Add Button */}
        <Link
          to={paths.category.new}
          className="px-4 flex justify-center items-center gap-2 py-2 bg-[#05396C] cursor-pointer text-white font-medium rounded-lg shadow-md 
               hover:bg-[#032d54] transition duration-200"
        >
          <FaPlus /> Add Category
        </Link>

        {/* Search Filter */}
        <div className="w-full md:w-96">
          <FilterComponent
            onFilter={(e) => setFilterText(e.target.value)}
            onClear={handleClear}
            filterText={filterText}
            placeholder="🔍 Search by name or description..."
          />
        </div>
      </div>
    );
  }, [filterText]);

  // 🔥 Fetch categories
  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchCategories());
    }
  }, [items?.length, dispatch]);

  if (loading) return <LinearLoader />;
  if (error) return <ErrorDisplay message={error} />;

  return (
    <div className="bg-gray-100 min-h-screen pt-3">
      <div className="bg-white shadow-lg rounded-lg p-4 md:p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          📂 Category List
        </h1>

        <div className="mb-4 w-full">{subHeaderCategories}</div>

        {/* Table Section */}
        <div className="w-full overflow-x-auto">
          <DataTableComponent data={filteredItems} columns={columns} />
        </div>
      </div>
    </div>
  );
}

export default CategoriesListPage;
