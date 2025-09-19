import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/authSlice"
import categoriesSlice from "./slices/categorySlice"

export const store = configureStore({
    reducer: {
        auth: authSlice,
        categories:categoriesSlice,
    },
})