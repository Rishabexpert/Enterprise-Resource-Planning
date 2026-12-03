import React, { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import swal from "sweetalert";
import axiosInstance from "../../../services/AxiosInstance";
import { employeeList } from "../../../store/slices/employeeSlice";
import Loading from "../../components/Loading/Loading";

const AddNewTask = ({ addTask, setAddTask, setReload, projectId }) => {
	const dispatch = useDispatch();

	const [loading, setLoading] = useState(false);
	const [addFormData, setAddFormData] = useState({
		projectId: projectId,
		taskName: "",
		description: "",
		startDate: "",
		endDate: "",
		assignedTo: [], // Optional, employees assigned to this task
		priority: "",
		status: "",
		comments: "",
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
		if (addFormData.taskName === "") {
			error = true;
			errorMsg = "Please fill task name";
		} else if (addFormData.description === "") {
			error = true;
			errorMsg = "Please fill description";
		} else if (addFormData.startDate === "") {
			error = true;
			errorMsg = "Please fill start date";
		} else if (addFormData.endDate === "") {
			error = true;
			errorMsg = "Please fill end date";
		} else if (addFormData.priority === "") {
			error = true;
			errorMsg = "Please fill priority";
		} else if (addFormData.status === "") {
			error = true;
			errorMsg = "Please fill status";
		} else if (addFormData.comments === "") {
			error = true;
			errorMsg = "Please fill comments";
		}


		if (!error) {
			setLoading(true);
			axiosInstance
				.post(`/create-task`, addFormData)
				.then(({ data }) => {
					swal(data.message, "Successfully Added", "success");
					setAddTask(false);
					setAddFormData({
						projectId: "",
						taskName: "",
						description: "",
						startDate: "",
						endDate: "",
						assignedTo: [],
						priority: "",
						status: "",
						comments: "",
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
		<Modal className="modal fade" show={addTask} onHide={setAddTask}>
			<div className="" role="document">
				<div className="">
					<form>
						<div className="modal-header">
							<h4 className="modal-title fs-20">Add Task</h4>
							<button type="button" className="close btn" onClick={() => setAddTask(false)}>
								<span>×</span>
							</button>
						</div>

						<div className="modal-body">
							<i className="flaticon-cancel-12 close"></i>
							<div className="add-contact-box">
								<div className="add-contact-content">
									<div className="form-group mb-3">
										<label className="text-black font-w500">Task Name</label>
										<div className="contact-name">
											<input
												type="text"
												className="form-control text-primary"
												autoComplete="off"
												name="taskName"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Task Name"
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

									<div className="d-flex gap-2">
										<div className="form-group mb-3" style={{ flex: 1 }}>
											<label className="text-black font-w500">Start Date</label>
											<div className="contact-occupation">
												<input
													type="date"
													autoComplete="off"
													name="startDate"
													required="required"
													onChange={handleAddFormChange}
													className="form-control text-primary"
													placeholder="Start Date"
												/>
											</div>
										</div>

										<div className="form-group mb-3" style={{ flex: 1 }}>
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
									</div>

									<div className="d-flex gap-2">
										<div className="form-group mb-3" style={{ flex: 1 }}>
											<label className="text-black font-w500">Priority</label>
											<div className="contact-occupation">
												<select
													autoComplete="off"
													required="required"
													className="form-control text-primary"
													name="priority"
													defaultValue={addFormData.priority}
													onChange={handleAddFormChange}
													placeholder="Priority">
													<option value="" disabled>
														Chose Priority
													</option>
													<option value="low">Low</option>
													<option value="medium">Medium</option>
													<option value="high">High</option>
												</select>
											</div>
										</div>

										<div className="form-group mb-3" style={{ flex: 1 }}>
											<label className="text-black font-w500">Status</label>
											<div className="contact-occupation">
												<select
													autoComplete="off"
													required="required"
													className="form-control text-primary"
													name="status"
													defaultValue={addFormData.status}
													onChange={handleAddFormChange}
													placeholder="Status">
													<option value="" disabled>
														Chose Status
													</option>
													<option value="not started">Not Started</option>
													<option value="in progress">In Progress</option>
													<option value="completed">Completed</option>
												</select>
											</div>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Assign to (Optional)</label>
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

									<div className="form-group mb-3">
										<label className="text-black font-w500">Comments</label>
										<div className="contact-name">
											<input
												type="text"
												className="form-control text-primary"
												autoComplete="off"
												name="comments"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Comments"
											/>
											<span className="validation-text"></span>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="modal-footer">
							<button type="submit" className="btn btn-primary" onClick={handleAddFormSubmit} disabled={loading}>
								{loading ? <Loading /> : "Add Task"}
							</button>

							<button
								type="button"
								onClick={() => {
									setAddTask(false);
									setAddFormData({
										projectId: "",
										taskName: "",
										description: "",
										startDate: "",
										endDate: "",
										assignedTo: [],
										priority: "",
										status: "",
										comments: "",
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

export default AddNewTask;
