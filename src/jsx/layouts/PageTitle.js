import React from "react";
import { Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const PageTitle = ({ pageHeading, motherMenu, activeMenu, backUrl }) => {
	let path = window.location.pathname.split("/");

	const nav = useNavigate();

	return (
		<div className="page-titles d-flex align-items-center justify-content-between">
			{/* <h4>{activeMenu}{pageHeading}</h4>	 */}
			<ol className="breadcrumb">
				<li className="breadcrumb-item">
					<Link to={`/${path[path.length - 1]}`}>{motherMenu}</Link>
				</li>
				<li className="breadcrumb-item active">
					<Link to={`/${path[path.length - 1]}`}>{activeMenu}</Link>
				</li>
			</ol>

			{backUrl && (
				<Button variant="outline-primary btn-sm" className="fs-3" onClick={() => nav(backUrl)}>
					<i className="fa fa-angle-left"></i>
				</Button>
			)}
		</div>
	);
};

export default PageTitle;
