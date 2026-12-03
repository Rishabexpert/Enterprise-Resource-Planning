import moment from "moment";
import React, { useEffect, useState } from "react";
import { Badge, Card, Col, ProgressBar, Row } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";
import AddNewTask from "./AddNewTask";

const TaskList = () => {
	const { search, state } = useLocation();
	const projectId = search?.split("=")[1];

	const navigate = useNavigate();

	const [pId, setPId] = useState(projectId);
	const [loading, setLoading] = useState(false);
	const [task, setTask] = useState([]);
	const [reload, setReload] = useState(0);
	const [addTask, setAddTask] = useState(false);

	useEffect(() => {
		if (!projectId) navigate(-1);
	}, [projectId]);

	useEffect(() => {
		setLoading(true);
		if (!pId) return;
		axiosInstance
			.get(`/getTasksByProject?projectId=${pId}`)
			.then(({ data }) => {
				setLoading(false);
				// console.log(data.data);
				setTask(data.data);
			})
			.catch((e) => console.log(e));
	}, [pId, reload]);

	return (
		<div>
			<PageTitle activeMenu="Task List" motherMenu="Project" backUrl="/project-list" />

			<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-end text-head">
				<button role="button" className="btn btn-primary font-w600" onClick={() => setAddTask(true)}>
					+ Add New Task
				</button>
				{addTask && <AddNewTask {...{ addTask, setAddTask, setReload, projectId: pId }} />}
			</div>

			<Row>
				{loading ? (
					<Col style={{ height: "50vh", position: "relative" }}>
						<Loading />
					</Col>
				) : task.length === 0 ? (
					<h4>No Task</h4>
				) : (
					task?.map((data, index) => {
						return (
							<Col xl="6" key={index}>
								<Card>
									<Card.Header>
										<Card.Title>{data?.taskName}</Card.Title>
										<Badge
											bg=""
											className={`${
												data?.status === "in progress"
													? "badge-warning"
													: data?.status === "completed"
													? "badge-secondary"
													: "badge-danger"
											} light badge-xs text-capitalize`}>
											Status : {data?.status}
										</Badge>
									</Card.Header>

									<Card.Body>
										<Card.Text>Description : {data?.description}</Card.Text>
										<Card.Text>Comments : {data?.comments}</Card.Text>
									</Card.Body>

									<Card.Footer className=" d-sm-flex justify-content-between align-items-center">
										<Card.Text className=" text-dark d-flex flex-column">
											<span className="m-0">
												Start Date : {moment(data?.startDate).format("DD/MM/YYYY")}
											</span>
											<span className="m-0">End Date : {moment(data?.endDate).format("DD/MM/YYYY")}</span>
										</Card.Text>
										<Badge
											bg=""
											className={`${
												data?.priority === "medium"
													? "badge-warning"
													: data?.priority === "low"
													? "badge-info"
													: "badge-danger"
											} light badge-xs text-capitalize`}>
											Priority : {data?.priority}
										</Badge>
									</Card.Footer>
								</Card>
							</Col>
						);
					})
				)}
			</Row>
		</div>
	);
};

export default TaskList;
