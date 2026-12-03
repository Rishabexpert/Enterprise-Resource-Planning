import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ls from "localstorage-slim";
import { toast } from "react-toastify";
import { saveTokenInLocalStorage } from "../../services/AuthService";
import axiosInstance from "../../services/AxiosInstance";

const initialState = {
	loading: false,
	error: null,
	auth: ls.get("userData")?.user || null,
	token: ls.get("userData")?.token || "",
};

export const login = createAsyncThunk("auth/login", async ({ email, password, nav }, { rejectWithValue }) => {
	try {
		const response = await axiosInstance.post("/employee-login", { email, password });
		toast.success("Login Successful !!");
		nav("/");
		return response.data.data;
	} catch (error) {
		return rejectWithValue(error.response.data);
	}
});

const authSlice = createSlice({
	name: "authSlice",
	initialState,
	reducers: {
		logout: (state, { payload }) => {
			state.auth = null;
			state.token = "";
			ls.remove("userData");
			payload("/");
		},
		updateAuth: (state, { payload }) => {
			state.auth = payload;
			saveTokenInLocalStorage({ user: payload, token: state.token });
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(login.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(login.fulfilled, (state, { payload }) => {
				state.loading = false;
				state.auth = payload?.user;
				state.token = payload?.token;
				saveTokenInLocalStorage(payload);
			})
			.addCase(login.rejected, (state, { payload }) => {
				state.loading = false;
				state.error = payload;
			});
	},
});

export const { logout, updateAuth } = authSlice.actions;

export default authSlice.reducer;
