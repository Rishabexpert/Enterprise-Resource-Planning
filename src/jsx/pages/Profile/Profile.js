import React, { Fragment, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import swal from "sweetalert";
import { updateAuth } from "../../../store/slices/authSlice";

const Profile = () => {
	const dispatch = useDispatch()
	const { auth } = useSelector((s) => s.authSlice);

	const [image, setImage] = useState(null);
	const [isEdit, setIsEdit] = useState(false);
	const [headline, setHeadline] = useState(auth?.headline || "");
	const [passportNumber, setPassportNumber] = useState(auth?.passportNumber || "");
	const [number, setNumber] = useState(auth?.phone || "");
	const [address, setAddress] = useState(auth?.address || "");
	const [aboutMe, setAboutMe] = useState(auth?.aboutMe || "");

	const inputRef = useRef();

	const handelUpdate = () => {
		let fromData = new FormData();
		fromData.append("headline", headline);
		fromData.append("phone", number);
		fromData.append("aboutMe", aboutMe);
		fromData.append("address", address);
		fromData.append("passportNumber", passportNumber);
		if (image) fromData.append("profilePic", image);

		axiosInstance
			.patch(`/updateMyInfo`, fromData)
			.then(({ data }) => {
				dispatch(updateAuth(data.data));
				swal("Success", data.message, "success");
				setIsEdit(false);
			})
			.catch((e) => console.log(e));
	};

	return (
		<Fragment>
			<div className="row">
				<div className="col-xl-9 col-xxl-8 col-lg-8">
					<div className="row">
						<div className="col-xl-12">
							<div className="card profile-card">
								<div className="card-header flex-wrap border-0 pb-0">
									<h3 className="fs-24 text-black font-w600 me-auto mb-2 pr-3">Edit Profile</h3>

									{isEdit ? (
										<>
											<Link
												to="#"
												onClick={() => { setIsEdit(false); setImage(null);}}
												className="btn btn-dark light btn-rounded me-3 mb-2">
												Cancel
											</Link>

											<Link
												className="btn btn-primary btn-rounded mb-2"
												to="#"
												onClick={() => handelUpdate()}>
												Save Changes
											</Link>
										</>
									) : (
										<Link to="#" onClick={() => setIsEdit(true)} className="btn btn-primary btn-rounded mb-2">
											Edit
										</Link>
									)}
								</div>

								<div className="card-body">
									<form>
										<div className="mb-1">
											<div className="title mb-4">
												<span className="fs-18 text-black font-w600">Generals</span>
											</div>

											<div className="row">
												<div className="col-xl-6 col-sm-6">
													<div className="form-group">
														<label>Headline</label>
														<input
															type="text"
															className="form-control"
															placeholder="Enter headline"
															readOnly={!isEdit}
															value={headline}
															onChange={(e) => setHeadline(e.target.value)}
														/>
													</div>
												</div>

												<div className="col-xl-6 col-sm-6">
													<div className="form-group">
														<label>Passport Number</label>
														<input
															type="text"
															className="form-control"
															placeholder="Type here"
															readOnly={!isEdit}
															value={passportNumber}
															onChange={(e) => setPassportNumber(e.target.value)}
														/>
													</div>
												</div>
											</div>
										</div>

										<div className="mb-1">
											<div className="title mb-4">
												<span className="fs-18 text-black font-w600">CONTACT</span>
											</div>

											<div className="row">
												<div className="col-xl-6 col-sm-6">
													<div className="form-group">
														<label>Mobile Phone</label>
														<div className="input-group input-icon mb-3">
															<div className="input-group-prepend">
																<span className="input-group-text" id="basic-addon1">
																	<i className="fa fa-phone" aria-hidden="true"></i>
																</span>
															</div>
															<input
																type="text"
																className="form-control"
																placeholder="Phone no."
																readOnly={!isEdit}
																value={number}
																onChange={(e) => setNumber(e.target.value)}
															/>
														</div>
													</div>
												</div>

												<div className="col-xl-6 col-sm-6">
													<div className="form-group">
														<label>Address</label>
														<div className="input-group">
															<input
																type="text"
																className="form-control"
																placeholder="Enter address"
																readOnly={!isEdit}
																value={address}
																onChange={(e) => setAddress(e.target.value)}
															/>
														</div>
													</div>
												</div>
											</div>
										</div>

										<div className="mb-5">
											<div className="title mb-4">
												<span className="fs-18 text-black font-w600">About me</span>
											</div>

											<div className="row">
												<div className="col-xl-12">
													<div className="form-group">
														<label>Tell About You</label>
														<textarea
															className="form-control"
															rows="8"
															readOnly={!isEdit}
															defaultValue={aboutMe}
															onChange={(e) => setAboutMe(e.target.value)}
														/>
													</div>
												</div>
											</div>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="col-xl-3 col-xxl-4 col-lg-4">
					<div className="row">
						<div className="col-xl-12">
							<div className="card  flex-lg-column flex-md-row ">
								<div className="card-body card-body text-center border-bottom profile-bx">
									<div className="profile-image mb-3 position-relative">
										<img
											src={image ? URL.createObjectURL(image) : auth?.profilePic}
											className="rounded-circle"
											alt=""
											style={{ width: "7rem", height: "7rem" }}
										/>
										{isEdit && (
											<div
												style={{
													width: "2rem",
													height: "2rem",
													borderRadius: "50%",
													background: "#fff",
													cursor: "pointer",
													position: "absolute",
													bottom: "5%",
													right: "30%",
												}}
												className="d-flex align-items-center justify-content-center"
												onClick={() => inputRef.current.click()}>
												<i className="fa fa-camera"></i>
												<input
													type="file"
													ref={inputRef}
													style={{ display: "none" }}
													onChange={(e) => setImage(e.target.files[0])}
												/>
											</div>
										)}
									</div>
									<h4 className="fs-22 text-black mb-1">{auth?.name}</h4>
									<p className="mb-0 text-capitalize">{auth?.status}</p>
								</div>

								<div className="card-body border-left">
									<div className="d-flex mb-3 align-items-center">
										<Link className="contact-icon me-3" to="#">
											<i className="fa fa-phone" aria-hidden="true"></i>
										</Link>
										<span className="text-black">{auth?.phone}</span>
									</div>

									<div className="d-flex mb-3 align-items-center">
										<Link className="contact-icon me-3" to="#">
											<i className="las la-envelope"></i>
										</Link>
										<span className="text-black">{auth?.email}</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
};

export default Profile;
