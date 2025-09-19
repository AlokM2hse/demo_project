import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../libs/axios";

//Login
export const login = createAsyncThunk(
    "auth/login",
    async (payload, thunkAPI) => {
        try {
            const res = await axiosInstance.post("/login", payload,{withCredentials:true});
            return res.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Login failed"
            );
        }
    }
);
