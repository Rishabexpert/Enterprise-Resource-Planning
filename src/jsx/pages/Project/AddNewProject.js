import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import swal from "sweetalert";
import axiosInstance from "../../../services/AxiosInstance";
import { employeeList } from "../../../store/slices/employeeSlice";
import Loading from "../../components/Loading/Loading";

const AddNewProject = ({ addProject, setAddProject, setReload }) => {
	const dispatch = useDispatch();

	const [loading, setLoading] = useState(false);
	const [addFormData, setAddFormData] = useState({
		projectName: "",
		description: "",
		endDate: "",
		managerId: "", // Optional, if not provided, JobPoster will be assigned
		employeeList: [], // Optional
	});

	const { employee } = useSelector((s) => s.employee);

	useEffect(() => {
		dispatch(employeeList({ userType: "employee" }));
	}, []);

	const handleAddFormChange = (event) => {
		event.preventDefault();
		const fieldName = event.target.getAttribute("name");
		const fieldValue = event.target.value;
		const newFormData = { ...addFormData };
		newFormData[fieldName] = fieldValue;
		setAddFormData(newFormData);
	};

	const handleAddInEmployeeList = (e) => {
		const value = e.target.value;

		const newFormData = { ...addFormData };
		newFormData.employeeList = [value];
		setAddFormData(newFormData);
	};

	const handleAddFormSubmit = (event) => {
		event.preventDefault();

		let error = false;
		let errorMsg = "";
		if (addFormData.projectName === "") {
			error = true;
			errorMsg = "Please fill project name";
		} else if (addFormData.description === "") {
			error = true;
			errorMsg = "Please fill description";
		} else if (addFormData.endDate === "") {
			error = true;
			errorMsg = "Please fill end date";
		}

		if (!error) {
			setLoading(true);
			axiosInstance
				.post(`/create-project`, addFormData)
				.then(({ data }) => {
					console.log(data);
					swal(data.message, "Successfully Added", "success");
					setAddProject(false);
					setAddFormData({
						projectName: "",
						description: "",
						endDate: "",
						managerId: "",
						employeeList: [],
					});
					setReload(Math.random());
					setLoading(false);
				})
				.catch((e) => {
					console.log(e);
					swal(e?.response?.data?.message, "Please try again !", "error");
					setLoading(false);
				});
		} else {
			swal("Oops", errorMsg, "error");
		}
	};
	
	return (
		<Modal className="modal fade" show={addProject} onHide={setAddProject}>
			<div className="" role="document">
				<div className="">
					<form>
						<div className="modal-header">
							<h4 className="modal-title fs-20">Add Project</h4>
							<button type="button" className="close btn" onClick={() => setAddProject(false)}>
								<span>×</span>
							</button>
						</div>

						<div className="modal-body">
							<i className="flaticon-cancel-12 close"></i>
							<div className="add-contact-box">
								<div className="add-contact-content">
									<div className="form-group mb-3">
										<label className="text-black font-w500">Project Name</label>
										<div className="contact-name">
											<input
												type="text"
												className="form-control text-primary"
												autoComplete="off"
												name="projectName"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Project Name"
											/>
											<span className="validation-text"></span>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Description</label>
										<div className="contact-name">
											<textarea
												className="form-control text-primary"
												rows="5"
												autoComplete="off"
												name="description"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Description"
												style={{ resize: "none" }}></textarea>
											<span className="validation-text"></span>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">End Date</label>
										<div className="contact-occupation">
											<input
												type="date"
												autoComplete="off"
												name="endDate"
												required="required"
												onChange={handleAddFormChange}
												className="form-control text-primary"
												placeholder="End Date"
											/>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Chose Employee (Optional)</label>
										<div className="contact-occupation">
											<select
												autoComplete="off"
												required="required"
												className="form-control text-primary"
												name="employeeList"
												defaultValue={""}
												onChange={handleAddInEmployeeList}
												placeholder="Employee List">
												<option value="" disabled>
													Chose Employee
												</option>
												{employee?.map((emp, idx) => {
													return (
														<option key={idx} value={emp?._id}>
															{emp?.name}
														</option>
													);
												})}
											</select>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="modal-footer">
							<button type="submit" className="btn btn-primary" onClick={handleAddFormSubmit} disabled={loading}>
								{loading ? <Loading /> : "Add Project"}
							</button>

							<button
								type="button"
								onClick={() => {
									setAddProject(false);
									setAddFormData({
										projectName: "",
										description: "",
										endDate: "",
										managerId: "",
										employeeList: [],
									});
								}}
								className="btn btn-danger">
								<i className="flaticon-delete-1"></i> Discard
							</button>
						</div>
					</form>
				</div>
			</div>
		</Modal>
	);
};

export default AddNewProject;
