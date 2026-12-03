import { nanoid } from "nanoid";
import React, { useState } from "react";
import { Button, Dropdown, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import swal from "sweetalert";
//Images
import { ReactComponent as FilterIcon } from "../../../icons/customIcon/FilterIcon.svg";
import PageTitle from "../../layouts/PageTitle";
import avartar5 from "./../../../images/avatar/5.png";
import user from "./../../../images/task/user.jpg";

const AllHrs = () => {
	const [hrAddModal, setHrAddModal] = useState(false);
	const [filterModal, setFilterModal] = useState(false);
	const [file, setFile] = useState(null);
	const [addFormData, setAddFormData] = useState({
		Cust_Id: "",
		Date_Join: "",
		Cust_Name: "",
		Location: "",
		image: null,
	});
	const [hrs, setHrs] = useState(Array(10).fill(""));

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
		console.log(addFormData);
		var error = false;
		var errorMsg = "";
		if (addFormData.Date_Join === "") {
			error = true;
			errorMsg = "Please fill date";
		} else if (addFormData.Cust_Name === "") {
			error = true;
			errorMsg = "Please fill name.";
		} else if (addFormData.Location === "") {
			error = true;
			errorMsg = "Please fill location";
		}
		if (!error) {
			const newContact = {
				id: nanoid(),
				Cust_Id: addFormData.Cust_Id,
				Date_Join: addFormData.Date_Join,
				Cust_Name: addFormData.Cust_Name,
				Location: addFormData.Location,
				image: addFormData.image,
			};
			setHrAddModal(false);
			swal("Good job!", "Successfully Added", "success");
			addFormData.Cust_Name = addFormData.Location = addFormData.Date_Join = "";
		} else {
			swal("Oops", errorMsg, "error");
		}
	};

	const drop = (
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
				<Dropdown.Item href="#">Edit</Dropdown.Item>
				<Dropdown.Item href="#" className="text-danger">
					Delete
				</Dropdown.Item>
			</Dropdown.Menu>
		</Dropdown>
	);

	const handleApplyFilter = () => {
		setFilterModal(false);
	};

	return (
		<>
			<PageTitle activeMenu="All HR" motherMenu="HRMS" />
			<div className="mb-sm-3 d-flex flex-wrap align-items-center text-head">
				<Link className="btn btn-primary font-w600 me-auto" onClick={() => setHrAddModal(true)}>
					+ Add New HR
				</Link>

				{/* <!-- Add HR Modal --> */}
				<Modal className="modal fade" show={hrAddModal} onHide={setHrAddModal}>
					<div className="" role="document">
						<div className="">
							<form>
								<div className="modal-header">
									<h4 className="modal-title fs-20">Add Task</h4>
									<button type="button" className="close btn" onClick={() => setHrAddModal(false)}>
										<span>×</span>
									</button>
								</div>

								<div className="modal-body">
									<i className="flaticon-cancel-12 close"></i>
									<div className="add-contact-box">
										<div className="add-contact-content">
											<div className="image-placeholder">
												<div className="avatar-edit">
													<input
														type="file"
														onChange={(e) => {
															setFile(e.target.files[0]);
															addFormData.image = e.target.files[0];
														}}
														id="imageUpload"
														onClick={(event) => setFile(event.target.value)}
													/>
													<label htmlFor="imageUpload" name=""></label>
												</div>

												<div className="avatar-preview">
													<div id="imagePreview">
														<img
															id="saveImageFile"
															src={file ? URL.createObjectURL(file) : user}
															alt={file ? file.name : null}
														/>
													</div>
												</div>
											</div>

											<div className="form-group mb-3">
												<label className="text-black font-w500">Customer Id</label>
												<div className="contact-name">
													<input
														type="text"
														className="form-control"
														autocomplete="off"
														name="Cust_Id"
														required="required"
														onChange={handleAddFormChange}
														placeholder="write Id"
													/>
													<span className="validation-text"></span>
												</div>
											</div>

											<div className="form-group mb-3">
												<label className="text-black font-w500">Deadline Date</label>
												<div className="contact-name">
													<input
														type="text"
														className="form-control"
														autocomplete="off"
														name="Date_Join"
														required="required"
														onChange={handleAddFormChange}
														placeholder="date"
													/>
													<span className="validation-text"></span>
												</div>
											</div>

											<div className="form-group mb-3">
												<label className="text-black font-w500">Client</label>
												<div className="contact-occupation">
													<input
														type="text"
														autocomplete="off"
														onChange={handleAddFormChange}
														name="Cust_Name"
														required="required"
														className="form-control"
														placeholder="name"
													/>
												</div>
											</div>

											<div className="form-group mb-3">
												<label className="text-black font-w500">Location</label>
												<div className="contact-occupation">
													<input
														type="text"
														autocomplete="off"
														name="Location"
														required="required"
														onChange={handleAddFormChange}
														className="form-control"
														placeholder="Location"
													/>
												</div>
											</div>
										</div>
									</div>
								</div>

								<div className="modal-footer">
									<button type="submit" className="btn btn-primary" onClick={handleAddFormSubmit}>
										Add
									</button>
									<button type="button" onClick={() => setHrAddModal(false)} className="btn btn-danger">
										<i className="flaticon-delete-1"></i> Discard
									</button>
								</div>
							</form>
						</div>
					</div>
				</Modal>

				{/* Filter DropDown */}
				<Dropdown
					as="li"
					className="nav-item dropdown notification_dropdown"
					show={filterModal}
					onHide={() => setFilterModal(false)}>
					<Link className="btn rounded  btn-primary" onClick={() => setFilterModal(!filterModal)}>
						<FilterIcon /> Filter
					</Link>

					<Dropdown.Menu className="dropdown-menu dropdown-menu-right" align="end">
						<div id="DZ_W_Notification1" className={` widget-media dz-scroll p-3 height380}`}>
							<ul className="timeline">
								<li>
									<div className="timeline-panel">
										<div className="media me-2 media-primary">
											<i className="fa fa-home"></i>
										</div>
										<div className="media-body">
											<h6 className="mb-1">Reminder : Treatment Time!</h6>
											<small className="d-block">29 July 2020 - 02:26 PM</small>
										</div>
									</div>
								</li>
							</ul>
						</div>

						<Link to={"#"} className="all-notification">
							<Button variant="info" onClick={handleApplyFilter}>
								Apply
							</Button>
						</Link>
					</Dropdown.Menu>
				</Dropdown>
			</div>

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
											<th className="pl-5" style={{ minWidth: 200 }}>
												Billing Address
											</th>
											<th>Joined</th>
											<th></th>
										</tr>
									</thead>

									<tbody id="customers">
										{hrs?.map((data, index) => {
											return (
												<tr key={index} className="btn-reveal-trigger">
													<td className="py-3">
														<Link to="/ecom-customers">
															<div className="media d-flex align-items-center">
																<div className="avatar avatar-xl me-2">
																	<div className="">
																		<img
																			className="rounded-circle img-fluid"
																			src={avartar5}
																			width="30"
																			alt=""
																		/>
																	</div>
																</div>
																<div className="media-body">
																	<h5 className="mb-0 fs--1">Ricky Antony</h5>
																</div>
															</div>
														</Link>
													</td>

													<td className="py-2">
														<a href="mailto:ricky@example.com">info@example.com</a>
													</td>

													<td className="py-2">
														<a href="tel:2012001851">(201) 200-1851</a>
													</td>

													<td className="py-2 pl-5 wspace-no">2392 Main Avenue, Penasauka</td>

													<td className="py-2">30/03/2018</td>

													<td className="py-2 text-right">{drop}</td>
												</tr>
											);
										})}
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

export default AllHrs;
