import moment from "moment";
import React, { useEffect, useState } from "react";
import { Badge, Card, Col, ProgressBar, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";
import AddNewProject from "./AddNewProject";

const ProjectList = () => {
	const navigate = useNavigate();

	const [loading, setLoading] = useState(false);
	const [project, setProject] = useState([]);
	const [reload, setReload] = useState(0);
	const [addProject, setAddProject] = useState(false);

	const { auth } = useSelector((s) => s.authSlice);

	useEffect(() => {
		if (!auth._id) return;
		setLoading(true);
		axiosInstance
			.get(`/getProjects?jobPosterId=${auth._id}`)
			.then(({ data }) => {
				setLoading(false);
				setProject(data.data.projects);
			})
			.catch((e) => console.log(e));
	}, [auth, reload]);

	return (
		<>
			<PageTitle activeMenu="Project List" motherMenu="Project" />

			<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-end text-head">
				<Link className="btn btn-primary font-w600" onClick={() => setAddProject(true)}>
					+ Add New Project
				</Link>
				{addProject && <AddNewProject {...{ addProject, setAddProject, setReload }} />}
			</div>

			<Row>
				{loading ? (
					<Col style={{ height: "50vh", position: "relative" }}>
						<Loading />
					</Col>
				) : project.length === 0 ? (
					<h4>No Project</h4>
				) : (
					project?.map((data, index) => {
						return (
							<Col xl="6" key={index} className="position-relative">
								<Card>
									<Card.Header>
										<Card.Title>{data?.projectName}</Card.Title>
										<Badge
											bg=""
											className={`${
												data?.status === "in progress"
													? "badge-warning"
													: data?.status === "completed"
													? "badge-secondary"
													: "badge-danger"
											} light badge-xs text-capitalize`}>
											{data?.status}
										</Badge>
									</Card.Header>

									<Card.Body>
										<Card.Text>{data?.description}</Card.Text>
										<span className="m-0">
											Progress <span className="pull-right">{data?.progress}%</span>
										</span>
										<ProgressBar now={data?.progress} variant="danger" />
									</Card.Body>

									<Card.Footer className=" d-sm-flex justify-content-between align-items-center">
										<Card.Text className=" text-dark d-flex flex-column">
											<span className="m-0">
												Start Date : {moment(data?.startDate).format("DD/MM/YYYY")}
											</span>
											<span className="m-0">End Date : {moment(data?.endDate).format("DD/MM/YYYY")}</span>
										</Card.Text>

										<button
											onClick={() => navigate(`/task-list?id=${data?._id}`, { state: data })}
											className="btn btn-primary"
											role="button">
											View Task
											{/* [{data?.tasks?.length}] */}
										</button>
									</Card.Footer>
								</Card>
							</Col>
						);
					})
				)}
			</Row>
		</>
	);
};

export default ProjectList;
