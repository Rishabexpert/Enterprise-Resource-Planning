import moment from "moment";
import React, { useEffect, useState } from "react";
import { Button, Modal, Pagination } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";

const LeavesList = () => {
	const [popupModal, setPopupModal] = useState(false);
	const [currentData, setCurrentData] = useState(null);
	const [leave, setLeave] = useState([]);
	const [loading, setLoading] = useState(false);
	const [reload, setReload] = useState(0);
	const [pagination, setPagination] = useState({});
	const [page, setPage] = useState(1);

	const { auth } = useSelector((state) => state.authSlice);

	useEffect(() => {
		setLoading(true);
		if (!auth?._id) return;
		axiosInstance
			.get(
				`/getAllLeaveRequests?jobPosterId=${
					auth?.userType === "employee" ? auth?.jobPosterId : auth?._id
				}&page=${page}&limit=10`
			)
			.then(({ data }) => {
				setLoading(false);
				setLeave(data.data);
				setPagination(data.pagination);
				setPage(data.pagination.page);
			})
			.catch((e) => {
				setLoading(false);
				console.log(e)
			});
	}, [reload, page, auth]);

	const handleApproveReject = (status) => {
		const raw = { leaveId: currentData._id, status };

		axiosInstance
			.post(`/updateLeaveStatus`, raw)
			.then(({ data }) => {
				setReload(Math.random());
				console.log(data);
				setPopupModal(false);
				setCurrentData(null);
			})
			.catch((e) => console.log(e));
	};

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

	return (
		<>
			<PageTitle activeMenu="List" motherMenu="Leave" />

			{/* Filter Modal */}
			<Modal
				className="fade"
				centered
				show={popupModal}
				onHide={() => {
					setPopupModal(false);
					setCurrentData(null);
				}}>
				<Modal.Header>
					<Modal.Title>Leave Approve/Reject</Modal.Title>
					<Button
						variant=""
						className="btn-close"
						onClick={() => {
							setPopupModal(false);
							setCurrentData(null);
						}}></Button>
				</Modal.Header>

				<Modal.Footer>
					<div className="d-flex gap-2">
						<Button variant="success" style={{ width: "10rem" }} onClick={() => handleApproveReject("approved")}>
							Approved
						</Button>

						<Button variant="danger" style={{ width: "10rem" }} onClick={() => handleApproveReject("rejected")}>
							Reject
						</Button>
					</div>
				</Modal.Footer>
			</Modal>

			<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-end text-head gap-4"></div>

			<div className="row">
				<div className="col-lg-12">
					<div className="card">
						<div className="card-body">
							<div className="table-responsive">
								<table className="table mb-0 table-striped respon-table-data">
									<thead>
										<tr>
											<th>Leave Type</th>
											<th>Leave Start</th>
											<th>Leave End</th>
											<th className="pl-5" style={{ minWidth: 200 }}>
												Leave Reason
											</th>
											<th>Status</th>
											{/* <th></th> */}
										</tr>
									</thead>

									<tbody id="customers">
										{loading ? (
											<tr style={{ position: "relative", height: "10rem" }}>
												<td>
													<Loading />
												</td>
											</tr>
										) : leave.length === 0 ? (
											<tr style={{ position: "relative", height: "5rem" }}>
												<td
													className="d-flex align-items-center justify-content-center fs-3"
													style={{
														position: "absolute",
														top: 0,
														left: 0,
														width: "100%",
														height: "100%",
													}}>
													No Employee Data
												</td>
											</tr>
										) : (
											leave?.map((data, index) => {
												return (
													<tr
														key={index}
														className="btn-reveal-trigger"
														role={auth.userType === "hr" ? "button" : ""}
														onClick={() => {
															if (auth.userType === "hr") {
																setPopupModal(true);
																setCurrentData(data);
															}
														}}>
														<td className="py-2 text-capitalize">{data?.leaveType}</td>
														<td className="py-2">{moment(data?.leaveStart).format("DD/MM/YYYY")}</td>
														<td className="py-2">{moment(data?.leaveEnd).format("DD/MM/YYYY")}</td>
														<td className="py-2 wspace-no">{data?.leaveReason}</td>
														<td
															className={`py-2 text-capitalize ${
																data?.status === "rejected"
																	? "text-danger"
																	: data?.status === "approved"
																	? "text-success"
																	: "text-warning"
															}`}>
															{data?.status}
														</td>
													</tr>
												);
											})
										)}
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>

			<PageNumber />
		</>
	);
};

export default LeavesList;
