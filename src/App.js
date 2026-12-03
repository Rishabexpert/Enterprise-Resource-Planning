import { lazy, Suspense, useEffect } from "react";
/// Components
import { connect, useDispatch } from "react-redux";
import { Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import Index from "./jsx/index";
// action
import { checkAutoLogin } from "./services/AuthService";
import { isAuthenticated } from "./store/selectors/AuthSelectors";
/// Style
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./css/style.css";
import "./vendor/bootstrap-select/dist/css/bootstrap-select.min.css";

const SignUp = lazy(() => import("./jsx/pages/Registration"));
const ForgotPassword = lazy(() => import("./jsx/pages/ForgotPassword"));
const Login = lazy(() => {
	return new Promise((resolve) => {
		setTimeout(() => resolve(import("./jsx/pages/Login")), 500);
	});
});

function withRouter(Component) {
	function ComponentWithRouterProp(props) {
		let location = useLocation();
		let navigate = useNavigate();
		let params = useParams();

		return <Component {...props} router={{ location, navigate, params }} />;
	}

	return ComponentWithRouterProp;
}

const Preloader = () => (
	<div id="preloader">
		<div className="sk-three-bounce">
			<div className="sk-child sk-bounce1"></div>
			<div className="sk-child sk-bounce2"></div>
			<div className="sk-child sk-bounce3"></div>
		</div>
	</div>
);

function AppComponent(props) {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	useEffect(() => {
		checkAutoLogin(dispatch, navigate);
	}, []);

	let unauthorizeRoutes = (
		<Routes>
			<Route path="/" element={<Login />} />
			<Route path="/page-register" element={<SignUp />} />
			<Route path="/page-forgot-password" element={<ForgotPassword />} />
		</Routes>
	);
	if (props.isAuthenticated) {
		return (
			<>
				<Suspense fallback={<Preloader  />}>
					<Index />
				</Suspense>
			</>
		);
	} else {
		return (
			<div className="vh-100">
				<Suspense fallback={<Preloader  />}>{unauthorizeRoutes}</Suspense>
			</div>
		);
	}
}

const mapStateToProps = (state) => {
	return {
		isAuthenticated: isAuthenticated(state),
	};
};

// export default withRouter(connect(mapStateToProps)(App));

const App = withRouter(AppComponent);
const ConnectedApp = connect(mapStateToProps)(App);

export default ConnectedApp;
