import React, { useEffect, useState } from "react";
import { Button, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { TagsInput } from "react-tag-input-component";
import swal from "sweetalert";
import axiosInstance from "../../../services/AxiosInstance";
import { employeeList } from "../../../store/slices/employeeSlice";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";
import { useLocation, useNavigate } from "react-router-dom";

const EditCourse = () => {
	const navigate = useNavigate();

	const courseData = useLocation().state

	const dispatch = useDispatch();
	const { employee } = useSelector((s) => s.employee);

	const [loading, setLoading] = useState(false);
	const [addFormData, setAddFormData] = useState({
		title: courseData?.title,
		description: courseData?.description,
		category: courseData?.category,
		duration: courseData?.duration,
		price: courseData?.price,
		trainer: courseData?.trainer,
		level: courseData?.level,
		language: courseData?.language,
		documentType: courseData?.documentType,
	});
	const [prerequisites, setPrerequisites] = useState(courseData?.prerequisites);
	const [thumbnail, setThumbnail] = useState(null);

	useEffect(() => {
		dispatch(employeeList({ userType: "employee" }));
	}, []);

	const handleAddFormChange = (event) => {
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
		if (addFormData.title === "") {
			error = true;
			errorMsg = "Please fill title";
		} else if (addFormData.description === "") {
			error = true;
			errorMsg = "Please fill description";
		} else if (addFormData.category === "") {
			error = true;
			errorMsg = "Please fill category";
		} else if (addFormData.duration === "") {
			error = true;
			errorMsg = "Please fill duration";
		} else if (addFormData.trainer === "") {
			error = true;
			errorMsg = "Please chose trainer";
		} else if (addFormData.level === "") {
			error = true;
			errorMsg = "Please fill level";
		} else if (addFormData.documentType === "") {
			error = true;
			errorMsg = "Please chose document Type";
		} else if (prerequisites.length === 0) {
			error = true;
			errorMsg = "Please chose prerequisites";
		}
		if (!error) {
			let formData = new FormData();
			formData.append("courseId", courseData._id);
			formData.append("title", addFormData.title);
			formData.append("description", addFormData.description);
			formData.append("category", addFormData.category);
			formData.append("duration", addFormData.duration);
			formData.append("price", addFormData.price);
			formData.append("trainer", addFormData.trainer);
			formData.append("prerequisites", JSON.stringify(prerequisites));
			formData.append("level", addFormData.level);
			formData.append("language", addFormData.language);
			if (thumbnail) formData.append("thumbnailUrl", thumbnail);
			formData.append("documentType", addFormData.documentType);
			setLoading(true);

			axiosInstance
				.put(`/update-course`, formData)
				.then(({ data }) => {
					swal(data.message, "Successfully Updated", "success");
					setAddFormData({
						title: "",
						description: "",
						category: "",
						duration: "",
						price: "",
						trainer: "",
						level: "",
						language: "",
						documentType: "",
					});
					setPrerequisites([]);
					setThumbnail(null);
					setLoading(false);
					navigate("/course-list");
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
		<>
			<PageTitle activeMenu="Create Course" motherMenu="Training & Certification / Course" backUrl="/course-list" />

			<div style={{ border: "0px solid #000" }} className="d-flex gap-3">
				<Col style={{ flex: 1 }}>
					<div className="form-group mb-3">
						<label className="text-black font-w500">Title</label>
						<div className="contact-name">
							<input
								type="text"
								className="form-control text-primary text-black"
								autoComplete="off"
								name="title"
								required="required"
								value={addFormData.title}
								onChange={handleAddFormChange}
								placeholder="Title"
							/>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Description</label>
						<div className="contact-name">
							<textarea
								className="form-control text-primary"
								rows="8"
								autoComplete="off"
								name="description"
								required="required"
								value={addFormData.description}
								onChange={handleAddFormChange}
								placeholder="Description"
								style={{ resize: "none" }}></textarea>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Category</label>
						<div className="contact-name">
							<input
								type="text"
								className="form-control text-primary text-black"
								autoComplete="off"
								name="category"
								required="required"
								value={addFormData.category}
								onChange={handleAddFormChange}
								placeholder="Category"
							/>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Duration</label>
						<div className="contact-name">
							<input
								type="number"
								className="form-control text-primary text-black"
								autoComplete="off"
								name="duration"
								required="required"
								value={addFormData.duration}
								onChange={handleAddFormChange}
								placeholder="Duration"
							/>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Price</label>
						<div className="contact-name">
							<input
								type="number"
								className="form-control text-primary text-black"
								autoComplete="off"
								name="price"
								required="required"
								value={addFormData.price}
								onChange={handleAddFormChange}
								placeholder="Price"
							/>
							<span className="validation-text"></span>
						</div>
					</div>
				</Col>

				<Col style={{ flex: 1 }}>
					<div className="form-group mb-3">
						<label className="text-black font-w500">Trainer</label>
						<div className="contact-occupation">
							<select
								autoComplete="off"
								required="required"
								className="form-control text-primary"
								name="trainer"
								defaultValue={addFormData.trainer}
								onChange={handleAddFormChange}
								placeholder="Trainer">
								<option value="" disabled>
									Chose Trainer
								</option>
								{employee?.map((e, i) => (
									<option key={i} value={e?._id}>
										{e?.name}
									</option>
								))}
							</select>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Pre Requisites</label>
						<div className="contact-name">
							<TagsInput
								value={prerequisites}
								classNames={{ input: "form-control text-black" }}
								onChange={setPrerequisites}
								name="prerequisites"
								placeHolder="Pre Requisites"
							/>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Level</label>
						<div className="contact-name">
							<select
								autoComplete="off"
								required="required"
								className="form-control text-primary"
								name="level"
								defaultValue={addFormData.trainer}
								onChange={handleAddFormChange}
								placeholder="Trainer">
								<option value="" disabled>
									Chose Level
								</option>
								<option value="beginner">Beginner</option>
								<option value="intermediate">Intermediate</option>
								<option value="advanced">Advanced</option>
							</select>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Language</label>
						<div className="contact-name">
							<input
								type="text"
								className="form-control text-primary text-black"
								autoComplete="off"
								name="language"
								required="required"
								value={addFormData.language}
								onChange={handleAddFormChange}
								placeholder="Language"
							/>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Thumbnail</label>
						<input
							className="form-control text-black"
							type="file"
							accept="image/*"
							onChange={(e) => setThumbnail(e.target.files[0])}
						/>
					</div>

					<div className="form-group mb-3">
						<label className="text-black font-w500">Document Type</label>
						<div className="contact-name">
							<select
								autoComplete="off"
								required="required"
								className="form-control text-primary"
								name="documentType"
								defaultValue={addFormData.trainer}
								onChange={handleAddFormChange}
								placeholder="Document Type">
								<option value="" disabled>
									Chose Document Type
								</option>
								<option value="draft">Draft</option>
								<option value="published">Published</option>
								<option value="deleted">Deleted</option>
							</select>
							<span className="validation-text"></span>
						</div>
					</div>

					<div className="d-flex justify-content-end mb-3">
						<Button
							variant={loading ? "dark" : "primary"}
							onClick={handleAddFormSubmit}
							disabled={loading}
							style={{ position: "relative", width: "15rem" }}>
							Update Course
							{loading && <Loading />}
						</Button>
					</div>
				</Col>
			</div>
		</>
	);
};

export default EditCourse;
