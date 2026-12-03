import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, Route, Routes } from "react-router-dom";
/// Css
import "./chart.css";
import "./index.css";
import "./step.css";

/// Layout
import Footer from "./layouts/Footer";
import Nav from "./layouts/nav";

/// Deshboard
import Application from "./components/Dashboard/Application/Application";
import Companies from "./components/Dashboard/Companies/Companies";
import DashboardDark from "./components/Dashboard/Home/DashboardDark";
import Home from "./components/Dashboard/Home/Home";
import Profile from "./components/Dashboard/Profile/Profile";
import SearchJobs from "./components/Dashboard/SearchJobs/SearchJobs";
import Statistics from "./components/Dashboard/Statistics/Statistics";
import Task from "./components/Dashboard/Task";

/// App
import AppProfile from "./components/AppsMenu/AppProfile/AppProfile";
import PostDetails from "./components/AppsMenu/AppProfile/PostDetails";
import Calendar from "./components/AppsMenu/Calendar/Calendar";
import Compose from "./components/AppsMenu/Email/Compose/Compose";
import Inbox from "./components/AppsMenu/Email/Inbox/Inbox";
import Read from "./components/AppsMenu/Email/Read/Read";

/// Product List
import Checkout from "./components/AppsMenu/Shop/Checkout/Checkout";
import EcomCustomers from "./components/AppsMenu/Shop/Customers/Customers";
import Invoice from "./components/AppsMenu/Shop/Invoice/Invoice";
import ProductDetail from "./components/AppsMenu/Shop/ProductGrid/ProductDetail";
import ProductGrid from "./components/AppsMenu/Shop/ProductGrid/ProductGrid";
import ProductList from "./components/AppsMenu/Shop/ProductList/ProductList";
import ProductOrder from "./components/AppsMenu/Shop/ProductOrder";

/// Charts
import ChartJs from "./components/charts/Chartjs";
import SparklineChart from "./components/charts/Sparkline";
import ApexChart from "./components/charts/apexcharts";
import RechartJs from "./components/charts/rechart";

/// Bootstrap
import UiAccordion from "./components/bootstrap/Accordion";
import UiAlert from "./components/bootstrap/Alert";
import UiBadge from "./components/bootstrap/Badge";
import UiButton from "./components/bootstrap/Button";
import UiButtonGroup from "./components/bootstrap/ButtonGroup";
import UiListGroup from "./components/bootstrap/ListGroup";
import UiModal from "./components/bootstrap/Modal";

import UiCards from "./components/bootstrap/Cards";
import UiCarousel from "./components/bootstrap/Carousel";
import UiDropDown from "./components/bootstrap/DropDown";
import UiGrid from "./components/bootstrap/Grid";
import UiPagination from "./components/bootstrap/Pagination";
import UiPopOver from "./components/bootstrap/PopOver";
import UiProgressBar from "./components/bootstrap/ProgressBar";
import UiTab from "./components/bootstrap/Tab";
import UiTypography from "./components/bootstrap/Typography";

/// Plugins
import JqvMap from "./components/PluginsMenu/JqvMap/JqvMap";
import Lightgallery from "./components/PluginsMenu/Lightgallery/Lightgallery";
import Select2 from "./components/PluginsMenu/Select2/Select2";
import MainSweetAlert from "./components/PluginsMenu/SweetAlert/SweetAlert";
import Toastr from "./components/PluginsMenu/Toastr/Toastr";

/// Widget
import Widget from "./pages/Widget";

/// Table
import BootstrapTable from "./components/table/BootstrapTable";
import DataTable from "./components/table/DataTable";
import FilteringTable from "./components/table/FilteringTable/FilteringTable";
import SortingTable from "./components/table/SortingTable/SortingTable";

/// Form
import CkEditor from "./components/Forms/CkEditor/CkEditor";
import Element from "./components/Forms/Element/Element";
import FormValidation from "./components/Forms/FormValidation/FormValidation";
import Pickers from "./components/Forms/Pickers/Pickers";
import Wizard from "./components/Forms/Wizard/Wizard";

/// Pages
import Error400 from "./pages/Error400";
import Error403 from "./pages/Error403";
import Error404 from "./pages/Error404";
import Error500 from "./pages/Error500";
import Error503 from "./pages/Error503";
import LockScreen from "./pages/LockScreen";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Todo from "./pages/Todo";

//Scroll To Top
import ScrollToTop from "./layouts/ScrollToTop";

// HMRS
import { io } from "socket.io-client";
import { setNewNotification, setNotification } from "../store/slices/socketSlice";
import BlockAccount from "./pages/BlockAccount/BlockAccount";
import Candidates from "./pages/Candidates/Candidates";
import AddLesson from "./pages/Course/AddLesson";
import Course from "./pages/Course/Course";
import CourseList from "./pages/Course/CourseList";
import CreateCourse from "./pages/Course/CreateCourse";
import EditCourse from "./pages/Course/EditCourse";
import EditLesson from "./pages/Course/EditLesson";
import LessonList from "./pages/Course/LessonList";
import Employees from "./pages/Employees/Employees";
import AllHrs from "./pages/HRMS/AllHrs";
import CreateJob from "./pages/Job/CreateJob";
import JobList from "./pages/Job/JobList";
import LeavesList from "./pages/Leaves/LeavesList";
import LeavesRequest from "./pages/Leaves/LeavesRequest";
import LeavesSetting from "./pages/Leaves/LeavesSetting";
import UserProfile from "./pages/Profile/Profile";
import EmployeeListForProject from "./pages/Project/EmployeeListForProject";
import ProjectList from "./pages/Project/ProjectList";
import ProjectListByEmployee from "./pages/Project/ProjectListByEmployee";
import TaskList from "./pages/Project/TaskList";
import ViewProject from "./pages/Project/ViewProject";

export const socket = io(`${process.env.REACT_APP_API_URL}/socket_connection`);
socket.on("connect", () => console.log("Connected=> " + socket.id));
socket.on("disconnect", () => console.log("Disconnect"));

const Markup = () => {
	const dispatch = useDispatch();
	const { auth } = useSelector((s) => s.authSlice);
	const userType = auth?.userType;
	const dev = true;

	const allRoutes = [
		// Dashboard
		{ url: "", component: <Home />, visible: true },

		// Profile
		{ url: "user-profile", component: <UserProfile />, visible: userType === "employee" },

		// Employee
		{ url: "employee", component: <Employees />, visible: userType === "hr" },

		// Project
		{ url: "project-list", component: <ProjectList />, visible: userType === "hr" },
		{ url: "task-list", component: <TaskList />, visible: userType === "hr" },
		{ url: "employee-list-for-project", component: <EmployeeListForProject />, visible: userType === "hr" },
		{ url: "view-project", component: <ViewProject />, visible: userType === "employee" },
		{
			url: "time-sheet",
			component: <ProjectListByEmployee />,
			visible: userType === "hr" || userType === "employee",
		},

		// Leave
		{ url: "leaves-list", component: <LeavesList />, visible: userType === "hr" || userType === "employee" },
		{ url: "leave-setting", component: <LeavesSetting />, visible: userType === "hr" },
		{ url: "leave-request", component: <LeavesRequest />, visible: userType === "employee" },

		// Course
		{ url: "course", component: <Course />, visible: userType === "employee" },
		{ url: "course-list", component: <CourseList />, visible: userType === "hr" },
		{ url: "create-course", component: <CreateCourse />, visible: userType === "hr" },
		{ url: "edit-course", component: <EditCourse />, visible: userType === "hr" },
		{ url: "lesson-list", component: <LessonList />, visible: userType === "hr" || userType === "employee" },
		{ url: "add-lesson", component: <AddLesson />, visible: userType === "hr" },
		{ url: "edit-lesson", component: <EditLesson />, visible: userType === "hr" },

		/// Dashboard
		{ url: "dashboard-dark", component: <DashboardDark />, visible: dev, visible: dev },
		{ url: "application", component: <Application />, visible: dev, visible: dev },
		{ url: "profile", component: <Profile />, visible: dev, visible: dev },
		{ url: "companies", component: <Companies />, visible: dev, visible: dev },
		{ url: "search-job", component: <SearchJobs />, visible: dev, visible: dev },
		{ url: "statistics", component: <Statistics />, visible: dev, visible: dev },
		{ url: "task", component: <Task />, visible: dev, visible: dev },

		// HRMS
		{ url: "all-hrs", component: <AllHrs /> },
		{ url: "block-account", component: <BlockAccount />, visible: dev },
		{ url: "candidates", component: <Candidates />, visible: dev },
		{ url: "create-job", component: <CreateJob />, visible: dev },
		{ url: "job-list", component: <JobList />, visible: dev },

		/// Apps
		{ url: "app-profile", component: <AppProfile />, visible: dev },
		{ url: "post-details", component: <PostDetails />, visible: dev },
		{ url: "email-compose", component: <Compose />, visible: dev },
		{ url: "email-inbox", component: <Inbox />, visible: dev },
		{ url: "email-read", component: <Read />, visible: dev },
		{ url: "app-calender", component: <Calendar />, visible: dev },

		/// Chart
		{ url: "chart-sparkline", component: <SparklineChart />, visible: dev },
		{ url: "chart-chartjs", component: <ChartJs />, visible: dev },
		{ url: "chart-apexchart", component: <ApexChart />, visible: dev },
		{ url: "chart-rechart", component: <RechartJs />, visible: dev },

		/// Bootstrap
		{ url: "ui-alert", component: <UiAlert />, visible: dev },
		{ url: "ui-badge", component: <UiBadge />, visible: dev },
		{ url: "ui-button", component: <UiButton />, visible: dev },
		{ url: "ui-modal", component: <UiModal />, visible: dev },
		{ url: "ui-button-group", component: <UiButtonGroup />, visible: dev },
		{ url: "ui-accordion", component: <UiAccordion />, visible: dev },
		{ url: "ui-list-group", component: <UiListGroup />, visible: dev },
		{ url: "ui-card", component: <UiCards />, visible: dev },
		{ url: "ui-carousel", component: <UiCarousel />, visible: dev },
		{ url: "ui-dropdown", component: <UiDropDown />, visible: dev },
		{ url: "ui-popover", component: <UiPopOver />, visible: dev },
		{ url: "ui-progressbar", component: <UiProgressBar />, visible: dev },
		{ url: "ui-tab", component: <UiTab />, visible: dev },
		{ url: "ui-pagination", component: <UiPagination />, visible: dev },
		{ url: "ui-typography", component: <UiTypography />, visible: dev },
		{ url: "ui-grid", component: <UiGrid />, visible: dev },

		/// Plugin
		{ url: "uc-select2", component: <Select2 />, visible: dev },
		{ url: "uc-sweetalert", component: <MainSweetAlert />, visible: dev },
		{ url: "uc-toastr", component: <Toastr />, visible: dev },
		{ url: "map-jqvmap", component: <JqvMap />, visible: dev },
		{ url: "uc-lightgallery", component: <Lightgallery />, visible: dev },

		/// Widget
		{ url: "widget-basic", component: <Widget />, visible: dev },

		/// Shop
		{ url: "ecom-product-grid", component: <ProductGrid />, visible: dev },
		{ url: "ecom-product-list", component: <ProductList />, visible: dev },
		{ url: "ecom-product-detail", component: <ProductDetail />, visible: dev },
		{ url: "ecom-product-order", component: <ProductOrder />, visible: dev },
		{ url: "ecom-checkout", component: <Checkout />, visible: dev },
		{ url: "ecom-invoice", component: <Invoice />, visible: dev },
		{ url: "ecom-product-detail", component: <ProductDetail />, visible: dev },
		{ url: "ecom-customers", component: <EcomCustomers />, visible: dev },

		/// Form

		{ url: "form-element", component: <Element />, visible: dev },
		{ url: "form-wizard", component: <Wizard />, visible: dev },
		{ url: "form-ckeditor", component: <CkEditor />, visible: dev },
		{ url: "form-pickers", component: <Pickers />, visible: dev },
		{ url: "form-validation", component: <FormValidation />, visible: dev },

		/// table
		{ url: "table-datatable-basic", component: <DataTable />, visible: dev },
		{ url: "table-bootstrap-basic", component: <BootstrapTable />, visible: dev },
		{ url: "table-filtering", component: <FilteringTable />, visible: dev },
		{ url: "table-sorting", component: <SortingTable />, visible: dev },

		/// pages
		{ url: "page-register", component: <Registration />, visible: dev },
		{ url: "page-login", component: <Login />, visible: dev },
		{ url: "todo", component: <Todo />, visible: dev },
	];
	// console.log(auth._id);
	useEffect(() => {
		socket.emit("fetch_notifications", auth._id);
		socket.on(`notifications_${auth._id}`, (payload) => {
			dispatch(setNotification(payload));
		});
	}, [socket]);

	useEffect(() => {
		socket.on(`employee_${auth?._id}`, (payload) => {
			dispatch(setNewNotification(payload.data));
		});
	}, [socket]);

	return (
		<>
			<Routes>
				<Route path="page-lock-screen" element={<LockScreen />} />
				<Route path="page-error-400" element={<Error400 />} />
				<Route path="page-error-403" element={<Error403 />} />
				<Route path="page-error-404" element={<Error404 />} />
				<Route path="page-error-500" element={<Error500 />} />
				<Route path="page-error-503" element={<Error503 />} />

				<Route element={<MainLayout />}>
					{allRoutes
						.filter((item) => item.visible)
						.map((data, i) => (
							<Route key={i} exact path={`${data.url}`} element={data.component} />
						))}
				</Route>
			</Routes>

			<ScrollToTop />
		</>
	);
};

function MainLayout() {
	const sideMenu = useSelector((state) => state.sideMenu);

	return (
		<div id="main-wrapper" className={`show ${sideMenu ? "menu-toggle" : ""}`}>
			<Nav />

			<div className="content-body" style={{ minHeight: window.screen.height - 45 }}>
				<div className="container-fluid">
					<Outlet />
				</div>
			</div>
			<Footer />
		</div>
	);
}

export default Markup;
