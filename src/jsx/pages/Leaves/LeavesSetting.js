import React, { useEffect, useState } from "react";
//Images
import { Button, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";

const LeavesSetting = () => {
	const [loading, setLoading] = useState(false);
	const [leaveSettingOption, setLeaveSettingOption] = useState([]);
	const [reload, setReload] = useState(0);
	const [type, setType] = useState("");
	const [count, setCount] = useState(0);

	useEffect(() => {
		setLoading(true);
		axiosInstance
			.get(`/getleavesSetting?jobPosterId=66e9645e27ad07231849c86b`)
			.then(({ data }) => {
				setLoading(false);
				setLeaveSettingOption(data.data);
			})
			.catch((e) => console.log(e));
	}, [reload]);

	const uploadLeaveSetting = () => {
		if (type === "") return toast.warn("Please add a type !!");
		if (count === 0) return toast.warn("Please add count !!");

		const raw = {
			leaveType: type,
			leaveCount: parseInt(count),
		};

		axiosInstance
			.post(`/updateLeaveSettings`, raw)
			.then(({ data }) => {
				setReload(Math.random());
				setType("");
				setCount(0);
			})
			.catch((e) => console.log(e));
	};

	return (
		<>
			<PageTitle activeMenu="Setting" motherMenu="Leave" />

			<div className="d-flex gap-4">
				<Col style={{ flex: 1 }} className="pe-5">
					<h3 className="mb-3">Leave Type List</h3>

					{loading ? (
						<div className="position-relative p-3 h-25">
							<Loading />
						</div>
					) : (
						leaveSettingOption?.map((data, index) => {
							return (
								<div key={index} className="d-flex gap-5 p-3 shadow rounded mb-3" style={{ background: "#fff" }}>
									<h4 className="m-0 text-capitalize" style={{ flex: 1 }}>
										Type: {data?.leaveType}
									</h4>
									<h4 className="m-0 text-capitalize" style={{ flex: 1 }}>
										Days: {data?.leaveCount}
									</h4>
								</div>
							);
						})
					)}
				</Col>

				<Col style={{ flex: 0.7 }} className="px-2">
					<h3 className="mb-1">Add Leave Type</h3>

					<div className="form-group mb-3">
						<label>Leave Type</label>
						<input
							className="form-control form-control-lg text-black"
							type="text"
							placeholder="Leave type"
							value={type}
							onChange={(e) => setType(e.target.value)}
						/>
					</div>

					<div className="form-group mb-3">
						<label>Number of days</label>
						<input
							className="form-control form-control-lg text-black"
							type="number"
							placeholder="Days"
							value={count}
							onChange={(e) => setCount(e.target.value)}
						/>
					</div>

					<div className="form-group mb-3 d-flex justify-content-end">
						<Button variant="primary btn-lg" onClick={uploadLeaveSetting}>
							Add
						</Button>
					</div>
				</Col>
			</div>
		</>
	);
};

export default LeavesSetting;
