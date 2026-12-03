// import { applyMiddleware, combineReducers, compose,createStore,} from 'redux';
// const middleware = applyMiddleware(thunk);
// const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
// export const store = createStore(reducers,  composeEnhancers(middleware));

import { configureStore } from "@reduxjs/toolkit";
// import { persistStore } from "redux-persist";

// Slices
import { AuthReducer } from "./reducers/AuthReducer";
import PostsReducer, { toggleMenu } from "./reducers/PostsReducer";
import todoReducers from "./reducers/Reducers";
// 
import authSlice from "./slices/authSlice";
import employeeSlice from "./slices/employeeSlice";
import socketSlice from "./slices/socketSlice";

export const store = configureStore({
	reducer: {
		authSlice: authSlice,
		employee: employeeSlice,
		sideMenu: toggleMenu,
		posts: PostsReducer,
		auth: AuthReducer,
		todoReducers,
		socket: socketSlice,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: false,
		}),
	// middleware: [thunk],
});

export const getStore = () => {
	return store;
};

// export const persistor = persistStore(store);
