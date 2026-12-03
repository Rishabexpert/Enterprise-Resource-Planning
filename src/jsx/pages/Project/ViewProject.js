import moment from "moment";
import React, { useEffect, useState } from "react";
import { Accordion, Badge, Button, Card, Modal, Pagination } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";

const ViewProject = () => {
	const { auth } = useSelector((s) => s.authSlice);

	const [projects, setProjects] = useState([]);
	const [page, setPage] = useState(1);
	const [pagination, setPagination] = useState({});
	const [modalPop, setModalPop] = useState(false);
	const [currentIds, setCurrentIds] = useState({ projectId: "", taskId: "" });
	const [date, setDate] = useState("");
	const [workingHours, setWorkingHours] = useState("");
	const [description, setDescription] = useState("");
	const [loading, setLoading] = useState(false);
	const [mainLading, setMainLading] = useState(false);

	const currentDate = moment().format("YYYY-MM-DD");
	const yesterdayDate = moment().subtract(1, "days").format("YYYY-MM-DD");

	useEffect(() => {
		if (!auth) return;
		setMainLading(true);
		axiosInstance
			.get(`/getEmployeeProjects?employeeId=${"66ebd2b4df48810299dac33c"}&page=${page}&limit=10`)
			.then(({ data }) => {
				setMainLading(false);
				setProjects(data.data);
				setPagination({ page: data.currentPage, totalPages: data.totalPages });
			})
			.catch((e) => console.log(e));
	}, [auth, page]);

	const PageNumber = () => {
		const handelPre = () => {
			if (pagination?.page > 1) setPage(page - 1);
		};

		const handelNext = () => {
			if (pagination?.page < pagination?.totalPages) setPage(page + 1);
		};

		let items = [];

		for (let number = 1; number <= pagination?.totalPages; number++) {
			items.push(
				<Pagination.Item key={number} active={number === pagination?.page}>
					{number}
				</Pagination.Item>
			);
		}

		return (
			<div className="d-flex justify-content-end">
				<Pagination className={`mt-4 pagination-gutter pagination-primary`}>
					<li className="page-item page-indicator">
						<Link className="page-link" to="#" onClick={handelPre}>
							<i className="la la-angle-left" />
						</Link>
					</li>
					{items}
					<li className="page-item page-indicator">
						<Link className="page-link" to="#" onClick={handelNext}>
							<i className="la la-angle-right" />
						</Link>
					</li>
				</Pagination>
			</div>
		);
	};

	const AddTimeSheet = () => {
		if (date === "") return toast.error("Please chose a date");
		if (isNaN(parseInt(workingHours))) return toast.error("Please enter a valid working hours");
		if (description == "") return toast.error("Please enter description");

		setLoading(true);

		const raw = {
			projectId: currentIds?.projectId,
			taskId: currentIds?.taskId,
			date: date,
			hoursWorked: parseInt(workingHours),
			description: description,
		};

		axiosInstance
			.post(`/addTimesheetEntry`, raw)
			.then(({ data }) => {
				toast.success(data.message);
				setCurrentIds({ projectId: "", taskId: "" });
				setDate("");
				setWorkingHours("");
				setDescription("");
				setLoading(false);
				setModalPop(false);
			})
			.catch((e) => console.log(e));
	};

	return (
		<>
			<PageTitle activeMenu="Project & Task List" motherMenu="Projects" />

			<Modal className="fade" show={modalPop} onHide={setModalPop} centered>
				<Modal.Header>
					<Modal.Title>Add Time Sheet Entry</Modal.Title>
					<Button onClick={() => setModalPop(false)} variant="" className="btn-close"></Button>
				</Modal.Header>

				<Modal.Body>
					<div className="form-group mb-3">
						<label>Date</label>
						<select value={date} className="form-control text-black" onChange={(e) => setDate(e.target.value)}>
							<option value="" disabled>
								Chose Date
							</option>
							<option value={currentDate}>{currentDate}</option>
							<option value={yesterdayDate}>{yesterdayDate}</option>
						</select>
					</div>

					<div className="form-group mb-3">
						<label>Working Hours</label>
						<input
							type="number"
							className="form-control text-black"
							placeholder="Working Hours"
							value={workingHours}
							onChange={(e) => setWorkingHours(e.target.value)}
						/>
					</div>

					<div className="form-group mb-3">
						<label>Description</label>
						<input
							type="text"
							className="form-control text-black"
							placeholder="Description"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
						/>
					</div>
				</Modal.Body>

				<Modal.Footer>
					{loading ? <Loading /> : ""}
					<Button
						onClick={() => {
							setModalPop(false);
							setCurrentIds({ projectId: "", taskId: "" });
						}}
						variant="danger light">
						Close
					</Button>

					<Button variant={loading ? "light" : "primary"} onClick={AddTimeSheet} disabled={loading}>
						Add Entry
					</Button>
				</Modal.Footer>
			</Modal>

			<Card className="card-body">
				<Accordion className="accordion" defaultActiveKey="null">
					{mainLading ? (
						<Loading />
					) : (
						projects?.map((data, index) => {
							return (
								<Accordion.Item className="accordion-item" key={index} eventKey={`${index}`}>
									<Accordion.Header className="accordion-header rounded-lg">
										<div className="d-flex flex-column position-relative" style={{ width: "98%" }}>
											<h3 className="m-0">{data?.projectName}</h3>
											<p className="m-0">{data?.description}</p>

											<Badge
												bg={
													data?.status === "not started"
														? "info"
														: data?.status === "in progress"
														? "warning"
														: ""
												}
												className="text-capitalize position-absolute"
												style={{ top: "0", right: "0%" }}>
												{data?.status}
											</Badge>

											<div className="d-flex gap-3">
												<p className="m-0">
													Starting Date : {moment(data?.startDate).format("DD-MM-YYYY")}
												</p>
												<p className="m-0">Ending Date : {moment(data?.endDate).format("DD-MM-YYYY")}</p>
											</div>
										</div>
									</Accordion.Header>

									<Accordion.Collapse eventKey={`${index}`}>
										<div className="accordion-body">
											{data?.tasks?.map((task, idx) => {
												return (
													<div
														key={idx}
														className="position-relative mb-4"
														style={{ border: "0px solid red" }}>
														<h4 className="m-0">{task?.taskName}</h4>
														<p className="m-0">{task?.description}</p>
														<Badge
															bg={
																task?.priority === "high"
																	? "danger"
																	: task?.priority === "medium"
																	? "warning"
																	: ""
															}
															className="text-capitalize position-absolute badge-sm"
															style={{ top: "0", right: "0%" }}>
															priority : {task?.priority}
														</Badge>

														<p className="m-0">
															Starting Date : {moment(task?.startDate).format("DD-MM-YYYY")}
														</p>
														<p className="m-0">
															Ending Date : {moment(task?.endDate).format("DD-MM-YYYY")}
														</p>
														<Button
															onClick={() => {
																setModalPop(true);
																setCurrentIds({ projectId: data._id, taskId: task._id });
															}}
															variant="info btn-xs"
															className="position-absolute"
															style={{ bottom: "0", right: "0%" }}>
															Add Time Sheet Entry
														</Button>
													</div>
												);
											})}
										</div>
									</Accordion.Collapse>
								</Accordion.Item>
							);
						})
					)}
				</Accordion>
			</Card>

			<PageNumber />
		</>
	);
};

export default ViewProject;
