import moment from "moment";
import React, { useEffect, useState } from "react";
import { Button, Dropdown, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ReactComponent as FilterIcon } from "../../../icons/customIcon/FilterIcon.svg";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import AddEmployee from "./AddEmployee";

const Employees = () => {
	const [hrAddModal, setHrAddModal] = useState(false);
	const [filterModal, setFilterModal] = useState(false);
	const [employees, setEmployees] = useState(Array(10).fill(""));
	const [loading, setLoading] = useState(false);
	const [filter, setFilter] = useState("All");
	const [reload, setReload] = useState(0);
	const [filterOption, setFilterOption] = useState("All");
	const [type, setType] = useState("employee");
	const [typeTemp, setTypeTemp] = useState("employee");
	const [loadingSub, setLoadingSub] = useState({ type: "", id: "" });
	const [updateEmployeeType, setUpdateEmployeeType] = useState(false);
	const [userTypeValue, setUserTypeValue] = useState("");

	const handelToggleStatus = (defaultData, index) => {
		setLoadingSub({ type: "status", id: defaultData._id });

		let formData = new FormData();
		formData.append("employeeId", defaultData?._id);
		formData.append("status", defaultData?.status === "active" ? "inactive" : "active");

		let tempEmpList = [...employees];

		axiosInstance
			.patch(`/updateEmployee`, formData)
			.then(({ data }) => {
				tempEmpList[index] = { ...tempEmpList[index], ...data.data };

				setLoadingSub({ type: "", id: "" });
				setEmployees([...tempEmpList]);
			})
			.catch((e) => {
				console.log(e);
				setLoadingSub({ type: "", id: "" });
			});
	};

	const handelUpdateUserType = () => {
		setLoadingSub({ type: "userType", id: userTypeValue._id });

		let formData = new FormData();
		formData.append("employeeId", userTypeValue?._id);
		formData.append("userType", userTypeValue?.userType);

		axiosInstance
			.patch(`/updateEmployee`, formData)
			.then(({ data }) => {
				setReload(Math.random());
				setUpdateEmployeeType(false);
				setLoadingSub({ type: "", id: "" });
			})
			.catch((e) => {
				console.log(e);
				setLoadingSub({ type: "", id: "" });
			});
	};

	const drop = (data, index) => (
		<Dropdown>
			<Dropdown.Toggle variant="primary" className="table-dropdown i-false btn  tp-btn-light sharp">
				<span className="fs--1">
					<svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" viewBox="0 0 24 24" version="1.1">
						<g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
							<rect x="0" y="0" width="24" height="24"></rect>
							<circle fill="#000000" cx="5" cy="12" r="2"></circle>
							<circle fill="#000000" cx="12" cy="12" r="2"></circle>
							<circle fill="#000000" cx="19" cy="12" r="2"></circle>
						</g>
					</svg>
				</span>
			</Dropdown.Toggle>

			<Dropdown.Menu>
				<Dropdown.Item
					href="#"
					onClick={() => {
						if (loadingSub.type === "" && loadingSub.id === "") handelToggleStatus(data, index);
					}}>
					{loadingSub.type === "status" && loadingSub.id === data.id
						? "Loading..."
						: data?.status === "active"
						? "Inactive"
						: "Active"}
				</Dropdown.Item>

				<Dropdown.Item
					href="#"
					onClick={() => {
						setUserTypeValue(data);
						setUpdateEmployeeType(true);
					}}>
					Update User Type
				</Dropdown.Item>
			</Dropdown.Menu>
		</Dropdown>
	);

	useEffect(() => {
		setLoading(true);
		axiosInstance
			.get(`/getEmployees?filter=${filter}&userType=${type}`)
			.then(({ data }) => {
				if (data.status) {
					setEmployees(data.data);
					setLoading(false);
				}
			})
			.catch((e) => console.log(e));
	}, [filter, reload, type]);

	return (
		<>
			{/* <PageTitle activeMenu="Employees" motherMenu="Employees" /> */}
			<div className="mb-sm-3 d-flex flex-wrap align-items-center text-head">
				<Link className="btn btn-primary font-w600 me-auto" onClick={() => setHrAddModal(true)}>
					+ Add New Employee
				</Link>

				{/* <!-- Add HR Modal --> */}
				<AddEmployee {...{ hrAddModal, setHrAddModal, setReload }} />

				{/* Filter DropDown */}
				<Dropdown as="li" className="nav-item dropdown notification_dropdown" show={filterModal}>
					<Link className="btn rounded  btn-primary" onClick={() => setFilterModal(!filterModal)}>
						<FilterIcon /> Filter
					</Link>

					<Dropdown.Menu className="dropdown-menu dropdown-menu-right" align="end">
						<div
							id="DZ_W_Notification1"
							className={`widget-media dz-scroll p-3 d-flex flex-wrap`}
							style={{ gap: "1rem" }}>
							<div className="d-flex align-items-center" style={{ gap: ".5rem" }}>
								<input
									type="radio"
									name="filter"
									id="AllFilter"
									role="button"
									checked={filterOption === "All"}
									onChange={() => setFilterOption("All")}
								/>
								<label htmlFor="AllFilter" className="m-0 fs-4" role="button">
									All
								</label>
							</div>

							<div className="d-flex align-items-center" style={{ gap: ".5rem" }}>
								<input
									type="radio"
									name="filter"
									id="CurrentFilter"
									role="button"
									checked={filterOption === "Current"}
									onChange={() => setFilterOption("Current")}
								/>
								<label htmlFor="CurrentFilter" className="m-0 fs-4" role="button">
									Current
								</label>
							</div>

							<div className="d-flex align-items-center" style={{ gap: ".5rem" }}>
								<input
									type="radio"
									name="filter"
									id="BlockedFilter"
									role="button"
									checked={filterOption === "Blocked"}
									onChange={() => setFilterOption("Blocked")}
								/>
								<label htmlFor="BlockedFilter" className="m-0 fs-4" role="button">
									Blocked
								</label>
							</div>

							<div className="d-flex align-items-center" style={{ gap: ".5rem" }}>
								<input
									type="radio"
									name="filter"
									id="FullTimeFilter"
									role="button"
									checked={filterOption === "FullTime"}
									onChange={() => setFilterOption("FullTime")}
								/>
								<label htmlFor="FullTimeFilter" className="m-0 fs-4" role="button">
									FullTime
								</label>
							</div>

							<div className="d-flex align-items-center" style={{ gap: ".5rem" }}>
								<input
									type="radio"
									name="filter"
									id="ContractFilter"
									role="button"
									checked={filterOption === "Contract"}
									onChange={() => setFilterOption("Contract")}
								/>
								<label htmlFor="ContractFilter" className="m-0 fs-4" role="button">
									Contract
								</label>
							</div>
						</div>

						<div className={`widget-media dz-scroll p-3 d-flex flex-wrap`} style={{ gap: "1rem" }}>
							<select
								defaultValue={type}
								className="form-control form-control-lg"
								onChange={(e) => setTypeTemp(e.target.value)}>
								<option value="hr">HR</option>
								<option value="employee">Employee</option>
								<option value="trainer">Trainer</option>
							</select>
						</div>

						<Link to={"#"} className="all-notification">
							<Button
								variant="info"
								onClick={() => {
									setFilterModal(false);
									setFilter(filterOption);
									setType(typeTemp);
								}}>
								Apply
							</Button>
						</Link>
					</Dropdown.Menu>
				</Dropdown>
			</div>

			<Modal className="modal fade center" show={updateEmployeeType} onHide={setUpdateEmployeeType} centered>
				<div className="" role="document">
					<div className="">
						<form>
							<div className="modal-header">
								<h4 className="modal-title fs-20">Update Employee Type</h4>
								<button type="button" className="close btn" onClick={() => setUpdateEmployeeType(false)}>
									<span>×</span>
								</button>
							</div>

							<div className="modal-body">
								<div className={`widget-media dz-scroll p-3 d-flex`} style={{ gap: "1rem" }}>
									<select
										value={userTypeValue?.userType}
										className="form-control form-control-lg"
										onChange={(e) => setUserTypeValue({ ...userTypeValue, userType: e.target.value })}>
										<option value="hr">HR</option>
										<option value="employee">Employee</option>
										<option value="trainer">Trainer</option>
									</select>
									<Button onClick={() => handelUpdateUserType()}>Update</Button>
								</div>
							</div>

							{/* <div className="modal-footer"></div> */}
						</form>
					</div>
				</div>
			</Modal>

			<div className="row">
				<div className="col-lg-12">
					<div className="card">
						<div className="card-body">
							<div className="table-responsive">
								<table className="table mb-0 table-striped respon-table-data">
									<thead>
										<tr>
											<th>Name</th>
											<th>Email</th>
											<th>Phone</th>
											<th>Employment Type</th>
											<th>Hired</th>
											<th>Status</th>
											<th></th>
										</tr>
									</thead>

									<tbody id="customers">
										{loading ? (
											<tr style={{ position: "relative", height: "10rem" }}>
												<td>
													<Loading />
												</td>
											</tr>
										) : employees.length === 0 ? (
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
											employees?.map((data, index) => {
												return (
													<tr key={index} className="btn-reveal-trigger">
														<td className="py-3">
															<Link to="/ecom-customers">
																<div className="media d-flex align-items-center">
																	<div className="avatar avatar-xl me-2">
																		<div
																			style={{
																				borderRadius: "50%",
																				height: "2rem",
																				width: "2rem",
																				display: "flex",
																				alignItems: "center",
																				justifyContent: "center",
																				background: "#40189D",
																			}}>
																			<span
																				style={{
																					height: "100%",
																					width: "100%",
																					display: "flex",
																					alignItems: "center",
																					justifyContent: "center",
																					color: "#fff",
																				}}>
																				{data?.name?.split("")[0]}
																			</span>
																		</div>
																	</div>
																	<div className="media-body">
																		<h5 className="mb-0 fs--1">{data?.name}</h5>
																	</div>
																</div>
															</Link>
														</td>

														<td className="py-2">
															<a href={`mailto:${data?.email}`}>{data?.email}</a>
														</td>

														<td className="py-2">
															<a href={`tel:${data?.phone}`}>{data?.phone}</a>
														</td>

														<td className="py-2 text-capitalize">{data?.employmentType}</td>

														<td className="py-2">{moment(data?.hiredAt).format("DD/MM/YYYY")}</td>

														<td className="py-2 pl-5 wspace-no text-capitalize">{data?.status}</td>

														<td className="py-2 text-right">{drop(data, index)}</td>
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
		</>
	);
};

export default Employees;
