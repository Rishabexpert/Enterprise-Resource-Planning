import React from "react";
import { useDispatch, useSelector } from "react-redux";
/// React router dom
import { Link } from "react-router-dom";
import { navtoggle } from "../../../store/actions/AuthActions";
/// images
// import logoText from "../../../images/logo-text.png";
// import logo from "../../../images/logo.png";
import logo from "../../../images/logo/logo.png";

const NavHeader = () => {
	const dispatch = useDispatch();
	const sideMenu = useSelector((state) => state.sideMenu);

	const handleToggle = () => {
		dispatch(navtoggle());
	};

	return (
		<div className="nav-header">
			<Link to="/" className="brand-logo">
				<img className="mt-3" src={logo} alt="" style={{width:"100%",}} />
				{/* <img className="logo-abbr" src={logo} alt="" /> */}
				{/* <img className="logo-compact" src={logoText} alt="" /> */}
				{/* <img className="brand-title" src={logoText} alt="" /> */}
			</Link>

			<div
				className="nav-control"
				onClick={() => {
					handleToggle();
				}}>
				<div className={`hamburger ${sideMenu ? "is-active" : ""}`}>
					<span className="line"></span>
					<span className="line"></span>
					<span className="line"></span>
				</div>
			</div>
		</div>
	);
};

export default NavHeader;
