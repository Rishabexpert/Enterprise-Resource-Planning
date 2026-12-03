import { useScrollPosition } from "@n8tb1t/use-scroll-position";
import React, { useContext, useReducer, useState } from "react";
import { Collapse } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../../context/ThemeContext";
// import { MenuList } from "./Menu";

const reducer = (previousState, updatedState) => ({
	...previousState,
	...updatedState,
});

const initialState = {
	active: "",
	activeSubmenu: "",
};

const SideBar = () => {
	const { auth } = useSelector((s) => s.authSlice);
	const userType = auth?.userType;
	const dev = true;

	const MenuList = [
		//Dashboard
		{
			title: "Dashboard",
			classChange: "mm-main",
			iconStyle: <i className="flaticon-381-networking"></i>,
			to: "/",
			visible: true,
		},

		//! HR
		// Employee
		{
			title: "Employee",
			classChange: "mm-main",
			iconStyle: <i className="fas fa-file-invoice"></i>,
			to: "employee",
			visible: userType === "hr",
		},

		//Project HR
		{
			title: "Project",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-networking"></i>,
			visible: userType === "hr",
			content: [
				{
					title: "Project List",
					to: "/project-list",
				},
				{
					title: "Employee List For Project",
					to: "employee-list-for-project",
				},
			],
		},

		//Project Employee
		{
			title: "Project",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-networking"></i>,
			visible: userType === "employee",
			content: [
				{
					title: "View Projects",
					to: "view-project",
				},
				{
					title: "Time Sheet",
					to: "time-sheet",
				},
			],
		},

		//Leaves
		{
			title: "Leaves",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-networking"></i>,
			visible: userType === "hr",
			content: [
				{
					title: "Leave List",
					to: "/leaves-list",
				},
				{
					title: "Leave Setting",
					to: "/leave-setting",
				},
			],
		},

		// Course
		{
			title: "Course",
			classChange: "mm-main",
			iconStyle: <i className="fas fa-file-invoice"></i>,
			to: "course",
			visible: userType === "employee",
		},

		//Training & Certification
		{
			title: "Training & Certification",
			classChange: "mm-main",
			iconStyle: <i className="flaticon-381-networking"></i>,
			visible: userType === "hr",
			content: [
				//Course
				{
					title: "Course",
					hasMenu: true,
					content: [
						{
							title: "Course List",
							to: "/course-list",
						},
						{
							title: "Create Course",
							to: "/create-course",
						},
						// {
						// 	title: "Assign Course to Tanner",
						// 	to: "/",
						// },
						// {
						// 	title: "Assign Course to Employee",
						// 	to: "/",
						// },
					],
				},
				//Certification
				{
					title: "Certification",
					hasMenu: true,
					content: [
						{
							title: "Certification List",
							to: "/",
						},
						{
							title: "Create Certification",
							to: "/",
						},
						{
							title: "Update Certification",
							to: "/",
						},
					],
				}, //Trainers
				{
					title: "Trainers",
					hasMenu: true,
					content: [
						{
							title: "Trainers List",
							to: "/",
						},
						{
							title: "Create Trainers",
							to: "/",
						},
						{
							title: "Update Trainers Details",
							to: "/",
						},
					],
				},
			],
		},

		//HRMS
		{
			title: "HRMS",
			classChange: "mm-collapse",
			iconStyle: <i className="fas fa-file-invoice"></i>,
			content: [
				{
					title: "All HR's",
					to: "/all-hrs",
				},
				{
					title: "Candidate List",
					to: "/candidates",
				},
				{
					title: "Job",
					hasMenu: true,
					content: [
						{
							title: "Create Jobs",
							to: "create-job",
						},
						{
							title: "Jobs List",
							to: "job-list",
						},
					],
				},
			],
		},

		//! Employee
		{
			title: "Leaves",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-networking"></i>,
			visible: userType === "employee",
			content: [
				{
					title: "Leave List",
					to: "/leaves-list",
				},
				{
					title: "Leave request",
					to: "/leave-request",
				},
			],
		},

		//Dashboard
		{
			title: "Dashboard",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-networking"></i>,
			visible: dev,
			content: [
				{
					title: "Dashboard",
					to: "/",
				},
				{
					title: "Dashboard Dark",
					to: "/dashboard-dark",
				},
				{
					title: "Search Job",
					to: "/search-job",
				},
				{
					title: "Application",
					to: "/application",
				},
				{
					title: "Profile",
					to: "/profile",
				},
				{
					title: "Companies",
					to: "/companies",
				},
				{
					title: "Statistics",
					to: "/statistics",
				},
				{
					title: "Task",
					to: "/task",
				},
			],
		},

		//Apps
		{
			title: "Apps",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-television"></i>,
			visible: dev,
			content: [
				{
					title: "Profile",
					to: "app-profile",
				},
				{
					title: "Post Details",
					to: "post-details",
				},
				{
					title: "Email",
					//to: './',
					hasMenu: true,
					content: [
						{
							title: "Compose",
							to: "email-compose",
						},
						{
							title: "Index",
							to: "email-inbox",
						},
						{
							title: "Read",
							to: "email-read",
						},
					],
				},
				{
					title: "Calendar",
					to: "app-calender",
				},
				{
					title: "Shop",
					//to: './',
					hasMenu: true,
					content: [
						{
							title: "Product Grid",
							to: "ecom-product-grid",
						},
						{
							title: "Product List",
							to: "ecom-product-list",
						},
						{
							title: "Product Details",
							to: "ecom-product-detail",
						},
						{
							title: "Order",
							to: "ecom-product-order",
						},
						{
							title: "Checkout",
							to: "ecom-checkout",
						},
						{
							title: "Invoice",
							to: "ecom-invoice",
						},
						{
							title: "Customers",
							to: "ecom-customers",
						},
					],
				},
			],
		},
		//Charts
		{
			title: "Charts",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-controls-3"></i>,
			visible: dev,
			content: [
				{
					title: "RechartJs",
					to: "chart-rechart",
				},
				{
					title: "Chartjs",
					to: "chart-chartjs",
				},
				{
					title: "Sparkline",
					to: "chart-sparkline",
				},
				{
					title: "Apexchart",
					to: "chart-apexchart",
				},
			],
		},
		//Boosttrap
		{
			title: "Bootstrap",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-internet"></i>,
			visible: dev,
			content: [
				{
					title: "Accordion",
					to: "ui-accordion",
				},
				{
					title: "Alert",
					to: "ui-alert",
				},
				{
					title: "Badge",
					to: "ui-badge",
				},
				{
					title: "Button",
					to: "ui-button",
				},
				{
					title: "Modal",
					to: "ui-modal",
				},
				{
					title: "Button Group",
					to: "ui-button-group",
				},
				{
					title: "List Group",
					to: "ui-list-group",
				},
				{
					title: "Cards",
					to: "ui-card",
				},
				{
					title: "Carousel",
					to: "ui-carousel",
				},
				{
					title: "Dropdown",
					to: "ui-dropdown",
				},
				{
					title: "Popover",
					to: "ui-popover",
				},
				{
					title: "Progressbar",
					to: "ui-progressbar",
				},
				{
					title: "Tab",
					to: "ui-tab",
				},
				{
					title: "Typography",
					to: "ui-typography",
				},
				{
					title: "Pagination",
					to: "ui-pagination",
				},
				{
					title: "Grid",
					to: "ui-grid",
				},
			],
		},
		//plugins
		{
			title: "Plugins",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-heart"></i>,
			visible: dev,
			content: [
				{
					title: "Select 2",
					to: "uc-select2",
				},
				// {
				//     title:'Noui Slider',
				//     to: 'uc-noui-slider',
				// },
				{
					title: "Sweet Alert",
					to: "uc-sweetalert",
				},
				{
					title: "Toastr",
					to: "uc-toastr",
				},
				{
					title: "Jqv Map",
					to: "map-jqvmap",
				},
				{
					title: "Light Gallery",
					to: "uc-lightgallery",
				},
			],
		},
		//Widget
		{
			title: "Widget",
			classChange: "mm-main",
			iconStyle: <i className="flaticon-381-settings-2"></i>,
			to: "widget-basic",
			visible: dev,
		},
		//Forms
		{
			title: "Forms",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-notepad"></i>,
			visible: dev,
			content: [
				{
					title: "Form Elements",
					to: "form-element",
				},
				{
					title: "Wizard",
					to: "form-wizard",
				},
				{
					title: "CkEditor",
					to: "form-ckeditor",
				},
				{
					title: "Pickers",
					to: "form-pickers",
				},
				{
					title: "Form Validate",
					to: "form-validation",
				},
			],
		},
		//Table
		{
			title: "Table",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-network"></i>,
			visible: dev,
			content: [
				{
					title: "Table Filtering",
					to: "table-filtering",
				},
				{
					title: "Table Sorting",
					to: "table-sorting",
				},
				{
					title: "Bootstrap",
					to: "table-bootstrap-basic",
				},
			],
		},
		//Pages
		{
			title: "Pages",
			classChange: "mm-collapse",
			iconStyle: <i className="flaticon-381-layer-1"></i>,
			visible: dev,
			content: [
				{
					title: "Error",
					hasMenu: true,
					content: [
						{
							title: "Error 400",
							to: "page-error-400",
						},
						{
							title: "Error 403",
							to: "page-error-403",
						},
						{
							title: "Error 404",
							to: "page-error-404",
						},
						{
							title: "Error 500",
							to: "page-error-500",
						},
						{
							title: "Error 503",
							to: "page-error-503",
						},
					],
				},
				{
					title: "Lock Screen",
					to: "page-lock-screen",
				},
			],
		},
	];

	/// Open menu
	let d = new Date();
	const { iconHover, sidebarposition, headerposition, sidebarLayout, ChangeIconSidebar } = useContext(ThemeContext);

	const [state, setState] = useReducer(reducer, initialState);

	let handleHeartBlast = document.querySelector(".heart");
	function heartBlast() {
		return handleHeartBlast.classList.toggle("heart-blast");
	}

	const [hideOnScroll, setHideOnScroll] = useState(true);
	useScrollPosition(
		({ prevPos, currPos }) => {
			const isShow = currPos.y > prevPos.y;
			if (isShow !== hideOnScroll) setHideOnScroll(isShow);
		},
		[hideOnScroll]
	);

	const handleMenuActive = (status) => {
		setState({ active: status });
		if (state.active === status) {
			setState({ active: "" });
		}
	};

	const handleSubmenuActive = (status) => {
		setState({ activeSubmenu: status });
		if (state.activeSubmenu === status) {
			setState({ activeSubmenu: "" });
		}
	};
	// Menu dropdown list End

	/// Path
	let path = window.location.pathname;
	path = path.split("/");
	path = path[path.length - 1];

	return (
		<div className="deznav">
			<div className="deznav-scroll ">
				<ul className="metismenu" id="menu">
					{MenuList.filter((item) => item.visible).map((data, index) => {
						let menuClass = data.classChange;
						if (menuClass === "menu-title") {
							return (
								<li className={menuClass} key={index}>
									{data.title}
								</li>
							);
						} else {
							return (
								<li
									className={`${menuClass === "mm-main" ? "" : "has-menu"} ${
										state.active === data.title ? "mm-active" : ""
									}`}
									key={index}>
									{data.content && data.content.length > 0 ? (
										<Link
											to={"#"}
											className="has-arrow ai-icon"
											onClick={() => {
												handleMenuActive(data.title);
											}}>
											{data.iconStyle} <span className="nav-text">{data.title}</span>
										</Link>
									) : (
										<Link
											to={data.to}
											onClick={() => {
												handleMenuActive(data.title);
											}}>
											{data.iconStyle} <span className="nav-text">{data.title}</span>
										</Link>
									)}
									<Collapse in={state.active === data.title && data.content ? true : false}>
										<ul className={`${menuClass === "mm-collapse" ? "mm-show" : ""}`}>
											{data.content &&
												data.content.map((data, index) => {
													return (
														<li
															key={index}
															className={`${
																state.activeSubmenu === data.title ? "mm-active" : ""
															}`}>
															{data.content && data.content.length > 0 ? (
																<>
																	<Link
																		to={data.to}
																		className={data.hasMenu ? "has-arrow" : ""}
																		onClick={() => {
																			handleSubmenuActive(data.title);
																		}}>
																		{data.title}
																	</Link>
																	<Collapse
																		in={state.activeSubmenu === data.title ? true : false}>
																		<ul
																			className={`${
																				menuClass === "mm-collapse" ? "mm-show" : ""
																			}`}>
																			{data.content &&
																				data.content.map((data, index) => {
																					return (
																						<li key={index}>
																							<Link
																								className={`${
																									path === data.to
																										? "mm-active"
																										: ""
																								}`}
																								to={data.to}>
																								{data.title}
																							</Link>
																						</li>
																					);
																				})}
																		</ul>
																	</Collapse>
																</>
															) : (
																<Link to={data.to}>{data.title}</Link>
															)}
														</li>
													);
												})}
										</ul>
									</Collapse>
								</li>
							);
						}
					})}
				</ul>

				<div className="copyright">
					<p>
						<strong>Izemp</strong>© {d.getFullYear()} All Rights Reserved
					</p>
					<p>
						Made with <span className="heart" onClick={heartBlast}></span> by pods
					</p>
				</div>
			</div>
		</div>
	);
};

export default SideBar;
