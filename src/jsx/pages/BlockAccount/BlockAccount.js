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

const BlockAccount = () => {
	const [filterModal, setFilterModal] = useState(false);
	const [hrs, setHrs] = useState(Array(10).fill(""));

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
			<PageTitle activeMenu="Block Account" motherMenu="HRMS" />
			<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-end text-head">
				<Link className="btn rounded  btn-primary" onClick={() => setFilterModal(true)}>
					<FilterIcon /> Filter
				</Link>

				{/* <!-- Filter Modal --> */}
				<Modal className="bd-example-modal-sm" size="sm" show={filterModal} onHide={setFilterModal}>
					<Modal.Header>
						<Modal.Title>Filter</Modal.Title>
						<Button variant="" className="btn-close" onClick={() => setFilterModal(false)}></Button>
					</Modal.Header>

					<Modal.Body style={{ border: "1px solid red" }}>Modal body text goes here.</Modal.Body>

					<Modal.Footer>
						<Button variant="info" onClick={handleApplyFilter}>
							Apply
						</Button>
					</Modal.Footer>
				</Modal>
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

export default BlockAccount;
