import axios from "axios";
import { store } from "../store/store";
import ls from 'localstorage-slim'
import { logout } from "../store/slices/authSlice";

const axiosInstance = axios.create({
	// baseURL: `https://react-course-b798e-default-rtdb.firebaseio.com/`,
	baseURL: `${process.env.REACT_APP_API_URL}/api`,
	// baseURL: `https://izemp-backend.vercel.app/api`,
});

axiosInstance.interceptors.request.use(
	async (config) => {
		const isLoginOrSignup = ["/employee-login", "/RegisterUser"].includes(config.url);
		if (isLoginOrSignup) delete config.headers.Authorization;

		const authUser = ls.get("userData") || null;
		const accessToken = authUser?.token;
		if (!isLoginOrSignup && accessToken) {
			config.headers.Authorization = accessToken;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

axiosInstance.interceptors.response.use(
	(response) => response,
	async (err) => {
		console.log("response=> ", err);
		if (err && err.message === "Network Error") {
			localStorage.clear();
			store.dispatch(logout());
		}
		return Promise.reject(err);
	}
);

export default axiosInstance;
