import React, { useEffect, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import swal from "sweetalert";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";
import { useNavigate } from "react-router-dom";

const LeavesRequest = () => {
	const navigate = useNavigate()
	const { auth } = useSelector((s) => s.authSlice);
	const [loading, setLoading] = useState(false);
	const [leaveTypeList, setLeaveTypeList] = useState([]);

	const [leaveType, setLeaveType] = useState("");
	const [startDate, setStartDate] = useState("");
	const [endDate, setEndDate] = useState("");
	const [reason, setReason] = useState("");
	const [attachment, setAttachment] = useState(null);
	const inputRef = useRef(null)

	useEffect(() => {
		if (!auth) return;
		axiosInstance
			.get(`getleavesSetting?jobPosterId=${auth?.jobPosterId}`)
			.then(({ data }) => {
				setLeaveTypeList(data.data);
			})
			.catch((e) => console.log(e));
	}, [auth]);

	const handelRequest = () => {
		if (leaveType === "") return swal("Leave type is empty", "Please Chose", "error");
		if (startDate === "") return swal("Starting date is empty", "Please Select", "error");
		if (endDate === "") return swal("Ending date is empty", "Please Select", "error");
		if (reason === "") return swal("Reason is empty", "Please Fill", "error");
		if (attachment === null) return swal("Attachment is empty", "Please add", "error");
		
		setLoading(true);
		
		let fromData = new FormData();
		fromData.append("leaveType", leaveType);
		fromData.append("leaveStart", startDate);
		fromData.append("leaveEnd", endDate);
		fromData.append("leaveReason", reason);
		fromData.append("attachment", attachment);

		axiosInstance
			.post(`/requestLeave`, fromData)
			.then(({ data }) => {
				setLoading(false);
				swal("Success", data.message, "success");
				setLeaveType("");
				setStartDate("");
				setEndDate("");
				setReason("");
				setAttachment(null);
				inputRef.current.value = "";
				navigate("/leaves-list");
			})
			.catch((e) => {
				setLoading(false);
				console.log(e);
			});
	};

	return (
		<>
			<PageTitle activeMenu="Request Leaves" motherMenu="Leave" />

			<div className="card">
				<div className="card-body">
					<div className="row">
						<div className="mb-3 row">
							<label className="col-sm-3 col-form-label">Leave Type</label>
							<div className="col-sm-9">
								<select
									className="form-control text-black"
									value={leaveType}
									onChange={(e) => setLeaveType(e.target.value)}>
									<option value="" disabled>
										Please Chose
									</option>
									{leaveTypeList?.map((t, i) => {
										return (
											<option key={i} value={t?.leaveType}>
												{t?.leaveType}
											</option>
										);
									})}
								</select>
							</div>
						</div>

						<div className="mb-3 row">
							<label className="col-sm-3 col-form-label">Starting Date</label>
							<div className="col-sm-9">
								<input
									type="date"
									className="form-control text-black"
									value={startDate}
									onChange={(e) => setStartDate(e.target.value)}
								/>
							</div>
						</div>

						<div className="mb-3 row">
							<label className="col-sm-3 col-form-label">Ending Date</label>
							<div className="col-sm-9">
								<input
									type="date"
									className="form-control text-black"
									value={endDate}
									onChange={(e) => setEndDate(e.target.value)}
								/>
							</div>
						</div>

						<div className="mb-3 row">
							<label className="col-sm-3 col-form-label">Leave Reason</label>
							<div className="col-sm-9">
								<textarea
									type="text"
									rows="4"
									className="form-control text-black"
									value={reason}
									onChange={(e) => setReason(e.target.value)}
								/>
							</div>
						</div>

						<div className="mb-3 row">
							<label className="col-sm-3 col-form-label">Attachment</label>
							<div className="col-sm-9">
								<input
									type="file"
									ref={inputRef}
									className="form-control text-black"
									onChange={(e) => setAttachment(e.target.files[0])}
								/>
							</div>
						</div>
					</div>

					<div className="col-lg-12 d-flex justify-content-end">
						<Button
							variant={loading ? "light" : "primary"}
							className="btn position-relative"
							onClick={handelRequest}
							disabled={loading}>
							Request Leave
							{loading && <Loading />}
						</Button>
					</div>
				</div>
			</div>
		</>
	);
};

export default LeavesRequest;
