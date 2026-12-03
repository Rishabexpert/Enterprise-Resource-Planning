import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import swal from "sweetalert";

const AddEmployee = ({ hrAddModal, setHrAddModal, setReload }) => {
    const [loading, setLoading] = useState(false)
	const [addFormData, setAddFormData] = useState({
		name: "",
		email: "",
		password: "",
		phone: "",
		employmentType: "",
		paymentChoice: "",
		dateOfJoining: "",
	});

	const handleAddFormChange = (event) => {
		event.preventDefault();
		const fieldName = event.target.getAttribute("name");
		const fieldValue = event.target.value;
		const newFormData = { ...addFormData };
		newFormData[fieldName] = fieldValue;
		setAddFormData(newFormData);
	};

	const handleAddFormSubmit = (event) => {
		event.preventDefault();

		let error = false;
        let errorMsg = "";
        if (addFormData.name === "") {
			error = true;
			errorMsg = "Please fill name";
		} else if (addFormData.email === "") {
			error = true;
			errorMsg = "Please fill email";
		} else if (addFormData.password === "") {
			error = true;
			errorMsg = "Please fill password";
		} else if (addFormData.phone === "") {
			error = true;
			errorMsg = "Please fill phone";
		} else if (addFormData.employmentType === "") {
			error = true;
			errorMsg = "Please chose employment type";
		} else if (addFormData.paymentChoice === "") {
			error = true;
			errorMsg = "Please fill payment choice";
		} else if (addFormData.dateOfJoining === "") {
			error = true;
			errorMsg = "Please chose joining date";
		}
        if (!error) {
            setLoading(true);
			axiosInstance
            .post(`/create-employee`, addFormData)
				.then(({ data }) => {
					console.log(data);
					swal(data.message, "Successfully Added", "success");
					setHrAddModal(false);
                    setAddFormData({
						name: "",
						email: "",
						password: "",
						phone: "",
						employmentType: "",
						paymentChoice: "",
						dateOfJoining: "",
                    });
                    setReload(Math.random());
                    setLoading(false);
				})
                .catch((e) => {
                    console.log(e)
                    swal(e?.response?.data?.message, "Please try again !", "error");
                    setLoading(false);
                });
		} else {
			swal("Oops", errorMsg, "error");
		}
	};

	return (
		<Modal className="modal fade" show={hrAddModal} onHide={setHrAddModal}>
			<div className="" role="document">
				<div className="">
					<form>
						<div className="modal-header">
							<h4 className="modal-title fs-20">Add Employee</h4>
							<button type="button" className="close btn" onClick={() => setHrAddModal(false)}>
								<span>×</span>
							</button>
						</div>

						<div className="modal-body">
							<i className="flaticon-cancel-12 close"></i>
							<div className="add-contact-box">
								<div className="add-contact-content">
									<div className="form-group mb-3">
										<label className="text-black font-w500">Name</label>
										<div className="contact-name">
											<input
												type="text"
												className="form-control text-primary"
												autoComplete="off"
												name="name"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Name"
											/>
											<span className="validation-text"></span>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Email</label>
										<div className="contact-name">
											<input
												type="text"
												className="form-control text-primary"
												autoComplete="off"
												name="email"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Email"
											/>
											<span className="validation-text"></span>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Password</label>
										<div className="contact-name">
											<input
												type="text"
												className="form-control text-primary"
												autoComplete="off"
												name="password"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Password"
											/>
											<span className="validation-text"></span>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Phone</label>
										<div className="contact-name">
											<input
												type="number"
												className="form-control text-primary"
												autoComplete="off"
												name="phone"
												required="required"
												onChange={handleAddFormChange}
												placeholder="Phone"
											/>
											<span className="validation-text"></span>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Employment Type</label>
										<div className="contact-occupation">
											<select
												autoComplete="off"
												required="required"
												className="form-control text-primary"
												name="employmentType"
												defaultValue={addFormData.employmentType}
												onChange={handleAddFormChange}
												placeholder="Employment Type">
												<option value="" disabled>
													Employment Type
												</option>
												<option value="fulltime">Full Time</option>
												<option value="contract">Contract</option>
											</select>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Payment Choice</label>
										<div className="contact-occupation">
											<select
												autoComplete="off"
												required="required"
												className="form-control text-primary"
												name="paymentChoice"
												defaultValue={addFormData.paymentChoice}
												onChange={handleAddFormChange}
												placeholder="Payment Choice">
												<option value="" disabled>
													Payment Choice
												</option>
												<option value="milestone">Mile Stone</option>
												<option value="single payment">Single Payment</option>
											</select>
										</div>
									</div>

									<div className="form-group mb-3">
										<label className="text-black font-w500">Date of Joining</label>
										<div className="contact-occupation">
											<input
												type="date"
												autoComplete="off"
												name="dateOfJoining"
												required="required"
												onChange={handleAddFormChange}
												className="form-control text-primary"
												placeholder="Date Of Joining"
											/>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="modal-footer">
							<button type="submit" className="btn btn-primary" onClick={handleAddFormSubmit} disabled={loading}>
								{loading?<Loading/>:"Add"}
							</button>

							<button
								type="button"
								onClick={() => {
									setHrAddModal(false);
									setAddFormData({
										name: "",
										email: "",
										password: "",
										phone: "",
										employmentType: "",
										paymentChoice: "",
										dateOfJoining: "",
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

export default AddEmployee;
