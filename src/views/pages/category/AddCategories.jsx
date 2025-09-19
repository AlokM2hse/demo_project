import React, { useState } from 'react';
import { useColors } from '../../../hooks/useColors';
import { addCategory } from '../../../store/services/categoryService';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ErrorDisplay from '../../components/ErrorDisplay';

function AddCategories() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const colors = useColors();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error } = useSelector((state) => state.categories);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(addCategory(formData)).unwrap();
      navigate('/categories'); // only navigate if success
    } catch (err) {
      console.error('Add category failed:', err);
    }
  };

  return (
    <div
      className="w-full shadow rounded-lg p-4"
      style={{ backgroundColor: colors.white, color: colors.black }}
    >
      <h2 className="text-2xl font-bold mb-6 text-left">Add Category</h2>

      {/* Show error inside form instead of replacing it */}
      {error && <ErrorDisplay message={error} />}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 mt-4 md:space-y-6 w-full lg:w-2/3"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">
            Name <span style={{ color: colors.red500 }}>*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none"
            style={{
              borderColor: colors.gray300,
              outlineColor: colors.primary,
            }}
          />
        </div>

        {/* Description */}
        <div>
          <label
            className="block text-sm font-medium mb-1"
            htmlFor="description"
          >
            Description (optional)
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded px-3 py-2 focus:outline-none"
            style={{
              borderColor: colors.gray300,
              outlineColor: colors.primary,
            }}
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full text-white font-medium cursor-pointer py-2 px-4 rounded transition"
          style={{ backgroundColor: colors.primary }}
        >
          Add Category
        </button>
      </form>
    </div>
  );
}

export default AddCategories;
