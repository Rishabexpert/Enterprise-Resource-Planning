import "bootstrap-daterangepicker/daterangepicker.css";
import React, { useEffect, useState } from "react";
import { Accordion, Badge, Card } from "react-bootstrap";
import DateRangePicker from "react-bootstrap-daterangepicker";
import { useLocation } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import PageTitle from "../../layouts/PageTitle";
//Images
import moment from "moment";
import { useSelector } from "react-redux";
import Loading from "../../components/Loading/Loading";

const ProjectListByEmployee = () => {
	const { search, state } = useLocation();
	const { auth } = useSelector((s) => s.authSlice);

	const userId = auth.userType === "employee" ? auth._id : search?.split("=")[1];

	const [projectData, setProjectData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [startDate, setStartDate] = useState(moment().startOf("month").format("YYYY-MM-DD"));
	const [endDate, setEndDate] = useState(moment().endOf("month").format("YYYY-MM-DD"));
	const [currentDate, setCurrentDate] = useState(moment().format("ddd MMM DD YYYY"));

	useEffect(() => {
		setLoading(true);
		axiosInstance
			.get(`/getProjectsofEmp?employeeId=${userId}&startDate=${startDate}&endDate=${endDate}`)
			.then(({ data }) => {
				// console.log(data.data);
				setProjectData(data.data);
				setLoading(false);
			})
			.catch((e) => console.log(e));
	}, [userId, startDate, endDate]);

	return (
		<>
			<PageTitle activeMenu="Task List" motherMenu="Project" backUrl="/employee-list-for-project" />

			<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-between text-head">
				<div className="example rangeDatePicker px-2">
					<h3 className="mb-0">{state?.name || auth?.name}</h3>
					<p className="mb-0">{state?.email || auth?.email}</p>
				</div>

				<div className="example rangeDatePicker d-flex align-items-center">
					<p className="mb-0" style={{ width: "10rem" }}>
						Date Range
					</p>
					<DateRangePicker
						initialSettings={{
							startDate: moment(moment().startOf("month").format("DD/MM/YYYY"), "DD/MM/YYYY"),
							endDate: moment(moment().endOf("month").format("DD/MM/YYYY"), "DD/MM/YYYY"),
						}}
						onApply={(event, picker) => {
							setStartDate(picker.startDate.format("YYYY-MM-DD"));
							setEndDate(picker.endDate.format("YYYY-MM-DD"));
						}}>
						<input type="text" className="form-control input-daterange-timepicker" />
					</DateRangePicker>
				</div>
			</div>

			<Card className="card-body">
				<Accordion className="accordion accordion-primary" defaultActiveKey="null">
					{loading ? (
						<div style={{ position: "relative", height: "10rem" }}>
							<Loading />
						</div>
					) : projectData.length === 0 ? (
						<div
							className="d-flex align-items-center justify-content-center fs-3"
							style={{ position: "relative", height: "10rem" }}>
							No Data
						</div>
					) : (
						projectData.map((d, index) => (
							<Accordion.Item className="accordion-item" key={index} eventKey={`${index}`}>
								<Accordion.Header
									className="accordion-header rounded-lg"
									style={{ background: currentDate === d?.date ? "rgba(0,255,0,.2)" : "" }}>
									<div
										className="d-flex align-items-center justify-content-between gap-5"
										style={{ width: "100%" }}>
										<div className="d-flex align-items-center gap-2" style={{ flex: 1.5 }}>
											<p className="m-0 fs-4">Date:</p>
											<p className="m-0 fs-4">{d?.date}</p>
										</div>

										<div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
											<p className="m-0 fs-4">Total Hours:</p>
											<p className="m-0 fs-4">{d?.totalHours}</p>
										</div>

										<div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
											<p className="m-0 fs-4">Attendance:</p>
											<p
												className={`m-0 fs-4 ${
													currentDate === d?.date ? "" : d?.present ? "text-success" : "text-danger"
												}`}
												style={{ color: currentDate === d?.date ? "rgba(0,29,255,1)" : "" }}>
												{d?.present ? "Present" : "Absent"}
											</p>
										</div>

										<div className="d-flex align-items-center gap-3" style={{ flex: 1 }}>
											<p className="m-0 fs-4">Tasks:</p>
											<p className="m-0 fs-4">{d?.tasks?.length}</p>
										</div>
									</div>
								</Accordion.Header>

								{d.tasks.length > 0 && (
									<Accordion.Collapse eventKey={`${index}`}>
										<div className="accordion-body">
											{d?.tasks?.map((item, idx) => {
												return (
													<div key={idx} className="position-relative mb-3 pb-3 border-bottom">
														<div className="d-flex gap-2 align-items-center">
															<h4 className="m-0">Project Name :</h4>
															<p className="m-0">{item?.projectName}</p>
														</div>

														<div className="d-flex gap-2 align-items-center">
															<h4 className="m-0">Task Name :</h4>
															<p className="m-0">{item?.taskName}</p>
														</div>

														<div className="d-flex gap-2 align-items-center">
															<h4 className="m-0" style={{ flexShrink: 0 }}>
																Hours Worked :
															</h4>
															<p className="m-0">{item?.hoursWorked}</p>
														</div>

														<div className="d-flex gap-2 align-items-center">
															<h4 className="m-0" style={{ flexShrink: 0 }}>
																Description :
															</h4>
															<p className="m-0">{item?.description}</p>
														</div>

														<div className="d-flex gap-3 position-absolute top-0 end-0">
															<Badge bg="primary">Approved : {item?.approved ? "Yes" : "No"}</Badge>

															<Badge
																bg="badge-lg"
																className={`${
																	item?.status === "in progress"
																		? "badge-warning"
																		: item?.status === "completed"
																		? "badge-secondary"
																		: "badge-danger"
																} light `}
																style={{ textTransform: "capitalize" }}>
																Status : {item?.status}
															</Badge>

															<Badge
																bg={`${
																	item?.priority === "high"
																		? "danger"
																		: item?.priority === "medium"
																		? "warning"
																		: "info"
																}`}
																style={{ textTransform: "capitalize" }}>
																Priority : {item?.priority}
															</Badge>
														</div>
													</div>
												);
											})}
										</div>
									</Accordion.Collapse>
								)}
							</Accordion.Item>
						))
					)}
				</Accordion>
			</Card>
		</>
	);
};

export default ProjectListByEmployee;
