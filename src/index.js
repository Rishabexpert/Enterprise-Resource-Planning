import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
// import App from "./App";
import ThemeContext from "./context/ThemeContext";
import reportWebVitals from "./reportWebVitals";
import { store } from "./store/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ConnectedApp from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	// <React.StrictMode>
	<Provider store={store}>
		<BrowserRouter basename="/">
			<ThemeContext>
				<ToastContainer
					position="top-right"
					autoClose={3000}
					limit={4}
					hideProgressBar={false}
					newestOnTop={false}
					rtl={false}
					pauseOnFocusLoss={false}
					draggable={false}
					pauseOnHover
					theme="dark"
				/>
				<ConnectedApp />
			</ThemeContext>
		</BrowserRouter>
	</Provider>
	// </React.StrictMode>
);
reportWebVitals();
