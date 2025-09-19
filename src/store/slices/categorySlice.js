// src/redux/slices/categorySlice.js
import { createSlice } from "@reduxjs/toolkit";
import { addCategory, deleteCategory, fetchCategories, getCategoryById, updateCategory } from "../services/categoryService";

const categorySlice = createSlice({
    name: "categories",
    initialState: {
        items: [],
        loading: false,
        error: null,
        item: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload.categories;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })

            //   // Add
            .addCase(addCategory.fulfilled, (state, action) => {
                state.items = [action?.payload?.category, ...state.items];
                state.error = null;
            })
            .addCase(addCategory.rejected, (state, action) => {
                state.error = action.payload.message;
            })

            // Update
            .addCase(updateCategory.fulfilled, (state, action) => {
                const updatedCategory = action.payload.category; 
                const index = state.items.findIndex((c) => c._id === updatedCategory._id);
                if (index !== -1) {
                    state.items[index] = updatedCategory; 
                }
                state.error = null;
            })
            .addCase(updateCategory.rejected, (state, action) => {
                state.error = action.payload?.message || action.payload;
            })

            // Delete
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.items = state.items.filter((c) => c.id !== action.payload);
            })
            .addCase(deleteCategory.rejected, (state, action) => {
                state.error = action.payload.message;
            })

            //getCategoryById
            .addCase(getCategoryById.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.item = null;
            })
            .addCase(getCategoryById.fulfilled, (state, action) => {
                state.loading = false;
                state.item = action.payload.category;
            })
            .addCase(getCategoryById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message;
            })
    },
});

export default categorySlice.reducer;
