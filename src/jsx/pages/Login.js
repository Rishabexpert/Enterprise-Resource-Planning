import React, { useEffect, useState } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../images/logo/logo.png";
import { formatError } from "../../services/AuthService";
import { login } from "../../store/slices/authSlice";
// import { loadingToggleAction, loginAction } from "../../store/actions/AuthActions";
// import logotext from "../../images/logo-text.png";
// import logo from "../../images/logo.png";

function Login(props) {
	const dispatch = useDispatch();
	const nav = useNavigate();

	const authSlice = useSelector((s) => s.authSlice);

	let errorsObj = { email: "", password: "" };
	const [errors, setErrors] = useState(errorsObj);
	const [remember, setRemember] = useState(false);
	const [email, setEmail] = useState(true ? "jobseeker@pods365.com" : "xyz@gmail.com");
	const [password, setPassword] = useState("Hello12345@");

	useEffect(() => {
		if (remember) setEmail("xyz@gmail.com");
		else setEmail("jobseeker@pods365.com");
	}, [remember]);

	useEffect(() => {
		if (authSlice.error) formatError(authSlice.error.message);
	}, [authSlice]);

	function onLogin(e) {
		e.preventDefault();
		let error = false;
		const errorObj = { ...errorsObj };
		if (email === "") {
			errorObj.email = "Email is Required";
			error = true;
		}
		if (password === "") {
			errorObj.password = "Password is Required";
			error = true;
		}
		setErrors(errorObj);
		if (error) {
			return;
		}

		dispatch(login({ email, password, nav }));
		// dispatch(loadingToggleAction(true));
		// dispatch(loginAction(email, password, nav));
	}

	return (
		<div className="login-form-bx">
			<div className="container-fluid">
				<div className="row">
					<div className="col-lg-6 col-md-7 box-skew d-flex">
						<div className="authincation-content">
							<div className="mb-4">
								<h3 className="mb-1 font-w600">Welcome to Izemp</h3>
								<p className="">Sign in by entering information below</p>
							</div>

							{props.errorMessage && (
								<div className="bg-red-300 text-red-900 border border-red-900 p-1 my-2">{props.errorMessage}</div>
							)}

							{props.successMessage && (
								<div className="bg-green-300 text-green-900 border border-green-900 p-1 my-2">
									{props.successMessage}
								</div>
							)}

							<form onSubmit={onLogin}>
								<div className="form-group">
									<label className="mb-2 ">
										<strong className="">Email</strong>
									</label>
									<input
										type="email"
										className="form-control"
										style={{ color: "#000" }}
										value={email}
										onChange={(e) => setEmail(e.target.value)}
									/>
									{errors.email && <div className="text-danger fs-12">{errors.email}</div>}
								</div>

								<div className="form-group">
									<label className="mb-2 ">
										<strong className="">Password</strong>
									</label>
									<input
										type="password"
										className="form-control"
										style={{ color: "#000" }}
										value={password}
										onChange={(e) => setPassword(e.target.value)}
									/>
									{errors.password && <div className="text-danger fs-12">{errors.password}</div>}
								</div>

								<div className="form-row d-flex justify-content-between mt-4 mb-2">
									<div className="form-group">
										<div className="form-check custom-checkbox ms-1 ">
											<input
												type="checkbox"
												className="form-check-input"
												id="basic_checkbox_1"
												checked={remember}
												onChange={(e) => setRemember(e.target.checked)}
											/>
											<label className="form-check-label" htmlFor="basic_checkbox_1">
												Remember my preference
											</label>
										</div>
									</div>
								</div>

								<div className="text-center">
									<button type="submit" className="btn btn-primary btn-block" disabled={authSlice?.loading}>
										{authSlice?.loading ? "Loading" : "Sign In"}
									</button>
								</div>
							</form>

							<div className="new-account mt-2">
								<p className="mb-0">
									Don't have an account?{" "}
									<Link className="text-black" to="/page-register">
										Sign up
									</Link>
								</p>
							</div>
						</div>
					</div>

					<div className="col-lg-6 col-md-5 d-flex box-skew1">
						<div className="inner-content align-self-center">
							<Link to="/" className="login-logo">
								<img src={logo} alt="" style={{ width: "15rem" }} />
								{/* <img src={logo} alt="" className="logo-icon me-2" /> */}
								{/* <img src={logotext} alt="" className="logo-text ms-1" /> */}
							</Link>
							<h2 className="m-b10 text-white">Login To You Now</h2>
							<p className="m-b40 text-white">User Experience & Interface Design Strategy SaaS Solutions</p>
							<ul className="social-icons mt-4">
								<li>
									<Link to={"#"}>
										<i className="fab fa-facebook-f"></i>
									</Link>
								</li>
								<li>
									<Link to={"#"}>
										<i className="fab fa-twitter"></i>
									</Link>
								</li>
								<li>
									<Link to={"#"}>
										<i className="fab fa-linkedin-in"></i>
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

const mapStateToProps = (state) => {
	return {
		errorMessage: state.auth.errorMessage,
		successMessage: state.auth.successMessage,
		showLoading: state.auth.showLoading,
	};
};
export default connect(mapStateToProps)(Login);
