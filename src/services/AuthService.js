import axios from "axios";
import ls from "localstorage-slim";
import swal from "sweetalert";
import { logout } from "../store/slices/authSlice";

export function signUp(email, password) {
	//axios call
	const postData = {
		email,
		password,
		returnSecureToken: true,
	};
	return axios.post(
		`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyD3RPAp3nuETDn9OQimqn_YF6zdzqWITII`,
		postData
	);
}

export function login(email, password) {
	const postData = {
		email,
		password,
	};
	return axios.post(
		`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyD3RPAp3nuETDn9OQimqn_YF6zdzqWITII`,
		postData
	);
}

export function formatError(errorResponse) {
	switch (errorResponse) {
		case "EMAIL_EXISTS":
			swal("Oops", "Email already exists", "error");
			break;
		case "EMAIL_NOT_FOUND":
			swal("Oops", "Email not found", "error", { button: "Try Again!" });
			break;
		case "Invalid credentials":
			swal("Oops", errorResponse, "error", { button: "Try Again!" });
			break;
		case "USER_DISABLED":
			return "User Disabled";

		default:
			swal("Oops", "Something wrong !!", "error", { button: "Try Again!" });
			return "";
	}
}

export function saveTokenInLocalStorage(tokenDetails) {
	tokenDetails.expireDate = new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000);
	ls.set("userData", tokenDetails);
}

export function runLogoutTimer(dispatch, timer, navigate) {
	setTimeout(() => {
		dispatch(logout(navigate));
	}, timer);
}

export function checkAutoLogin(dispatch, navigate) {
	const tokenDetailsString = ls.get("userData");
	let tokenDetails = "";
	if (!tokenDetailsString) {
		dispatch(logout(navigate));
		return;
	}

	tokenDetails = tokenDetailsString;
	let expireDate = new Date(tokenDetails.expireDate);
	let todaysDate = new Date();

	if (todaysDate > expireDate) {
		dispatch(logout(navigate));
		return;
	}

	const timer = expireDate.getTime() - todaysDate.getTime();
	runLogoutTimer(dispatch, timer, navigate);
}

export function isLogin() {
	const tokenDetailsString = ls.get("userData");

	if (tokenDetailsString) return true;
	else return false;
}
