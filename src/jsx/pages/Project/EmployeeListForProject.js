import React, { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
//Images
import { useNavigate } from "react-router-dom";
import { employeeList } from "../../../store/slices/employeeSlice";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";

const EmployeeListForProject = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const { employee, loading } = useSelector((s) => s.employee);

	useEffect(() => {
		dispatch(employeeList({ userType: "employee" }));
	}, []);

	return (
		<>
			<PageTitle activeMenu="Employee List" motherMenu="Project" />
			<Row>
				{loading ? (
					<Col style={{ height: "50vh", position: "relative" }}>
						<Loading />
					</Col>
				) : (
					employee?.map((data, index) => {
						return (
							<div
								className="col-xl-3 col-xxl-4 col-lg-6 col-sm-6"
								key={index}
								role="button"
								onClick={() => navigate(`/time-sheet?id=${data?._id}`, { state: data })}>
								<div className="widget-stat card">
									<div className="card-body py-3 px-3">
										<div className="media ai-icon">
											<span className="me-3 bgl-primary text-primary">
												<svg
													id="icon-customers"
													xmlns="http://www.w3.org/2000/svg"
													width="30"
													height="30"
													viewBox="0 0 24 24"
													fill="none"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
													className="feather feather-user">
													<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
													<circle cx="12" cy="7" r="4"></circle>
												</svg>
											</span>

											<div className="media-body" style={{ overflow: "hidden" }}>
												<h4 className="mb-1">{data?.name}</h4>
												<p className="mb-0">{data?.email}</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						);
					})
				)}
			</Row>
		</>
	);
};

export default EmployeeListForProject;

{
	/* <Col xl="6" >
	<Card>
		<Card.Header>
			<Card.Title>{data?.name}</Card.Title>
		</Card.Header>
		<Card.Body>
			<Card.Text>
				This is a wider card with supporting text and below as a natural lead-in to the additional content. This content
				is a little
				<br /> bit longer. Some quick example text to build the bulk{" "}
			</Card.Text>
		</Card.Body>
		<Card.Footer className=" d-sm-flex justify-content-between align-items-center">
			<Card.Text className=" text-dark d-inline">Last updated 3 mins ago</Card.Text>
			<Link to={"#"} className="btn btn-primary">
				Go somewhere
			</Link>
		</Card.Footer>
	</Card>
</Col>; */
}
