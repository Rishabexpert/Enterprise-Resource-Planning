import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../services/AxiosInstance";

const initialState = {
	notification: [],
	isSeenCount: 0,
};

export const markSeen = createAsyncThunk("socketSlice/markSeen", async (id) => {
	const raw = { userId: id };
	const response = await axiosInstance.post("/markIsSeen", raw);
	return response.data.data;
});

const socketSlice = createSlice({
	name: "socketSlice",
	initialState,
	reducers: {
		setNotification: (state, { payload }) => {
			state.notification = payload;
			let count = 0;
			payload.map((item) => {
				if (item.isSeen === false) count++;
			});
			state.isSeenCount = count;
		},
		setNewNotification: (state, { payload }) => {
			state.notification.push(payload);
			state.isSeenCount += 1;
		},
	},
	extraReducers: (builder) => {
		builder.addCase(markSeen.fulfilled, (state, { payload }) => {
			state.isSeenCount = 0;
		});
	},
});

export const { setNotification, setNewNotification } = socketSlice.actions;

export default socketSlice.reducer;
