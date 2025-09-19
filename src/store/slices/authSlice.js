import { createSlice } from "@reduxjs/toolkit";
import { login } from "../services/authServices";

const initialState = {
    user: null,
    error: null,
    isLoading: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // 🔹 Login
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error.message;
            })

    },
});

export const { logoutLocal } = authSlice.actions;
export default authSlice.reducer;
