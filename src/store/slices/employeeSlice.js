import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../services/AxiosInstance";

const initialState = {
	loading: true,
	error: null,
	employee: [],
};

export const employeeList = createAsyncThunk("employee/list", async ({ userType, search="" }, { rejectWithValue }) => {
	try {
		const response = await axiosInstance.get(`/getEmployees?filter=All&userType=${userType}&search=${search}`);
		return response?.data?.data || [];
	} catch (error) {
		return rejectWithValue(error.response.data);
	}
});

const employeeSlice = createSlice({
	name: "employeeSlice",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(employeeList.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(employeeList.fulfilled, (state, { payload }) => {
				state.loading = false;
				state.employee = payload;
			})
			.addCase(employeeList.rejected, (state, { payload }) => {
				state.loading = false;
				state.error = payload;
			});
	},
});

export const {} = employeeSlice.actions;

export default employeeSlice.reducer;
