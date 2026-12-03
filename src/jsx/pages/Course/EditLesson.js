import React, { useState } from "react";
import { Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import swal from "sweetalert";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";

const EditLesson = () => {
	const lessonData = useLocation().state?.lessonData;
	const courseId = useLocation().state?.courseId;
	const navigate = useNavigate();

	const [loading, setLoading] = useState(false);
	const [title, setTitle] = useState(lessonData?.title || "");
	const [description, setDescription] = useState(lessonData?.description || "");
	const [video, setVideo] = useState(null);
	const [duration, setDuration] = useState(lessonData?.duration || 0);
	//'video', 'pdf', 'doc','img'

	const handelAddLesson = () => {
		let error = false;
		let errorMsg = "";

		if (!lessonData || !courseId) return navigate(-1);

		if (title === "") {
			error = true;
			errorMsg = "Please fill title";
		} else if (description === "") {
			error = true;
			errorMsg = "Please fill description";
		} else if (duration === 0) {
			error = true;
			errorMsg = "Please add duration";
		}

		let ext = "";

		if (video) {
			const split = video.name.split(".");
			ext = split[split.length - 1];

			const img = ["png", "gif", "webp", "jpeg", "jpg"];

			if (ext === "docx" || ext === "doc") ext = "doc";
			if (img.includes(ext)) ext = "img";
			if (ext === "mp4") ext = "video";
			if (ext === "pdf") ext = "pdf";
		}

		if (!error) {
			setLoading(true);

			let formData = new FormData();
			formData.append("courseId", courseId);
			formData.append("lessonId", lessonData._id);
			formData.append("title", title);
			formData.append("description", description);
			formData.append("duration", duration);
			if (video) formData.append("videoUrl", video);
            if (ext) formData.append("documentType", ext);

			axiosInstance
				.put(`/update-lesson`, formData)
				.then(({ data }) => {
					swal(data.message, "Successfully Updated", "success");
					setLoading(false);
					navigate(-1);
				})
				.catch((e) => console.log(e));
		} else {
			swal("Oops", errorMsg, "error");
		}
	};

	return (
		<>
			<PageTitle activeMenu="Edit Lesson" motherMenu="Training & Certification / Course" backUrl={-1} />

			<div className="card">
				<div className="card-body">
					<div className="row">
						<div className="col-lg-12">
							<div className="form-group">
								<label className="form-label">Title</label>
								<input
									type="text"
									className="form-control text-black"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
								/>
							</div>
						</div>

						<div className="col-lg-12">
							<div className="form-group">
								<label className="form-label">Description</label>
								<textarea
									type="text"
									rows="4"
									className="form-control text-black"
									value={description}
									onChange={(e) => setDescription(e.target.value)}
								/>
							</div>
						</div>

						<div className="col-lg-12">
							<div className="form-group">
								<label className="form-label">Video / PDF / Doc / Image (Optional)</label>
								<input
									type="file"
									className="form-control text-black"
									onChange={(e) => setVideo(e.target.files[0])}
								/>
							</div>
						</div>

						<div className="col-lg-12">
							<div className="form-group">
								<label className="form-label">Duration (Minutes)</label>
								<input
									type="number"
									className="form-control text-black"
									value={duration}
									onChange={(e) => setDuration(e.target.value)}
								/>
							</div>
						</div>
					</div>

					<div className="col-lg-12 d-flex justify-content-end">
						<Button
							variant={loading ? "light" : "primary"}
							className="btn position-relative"
							onClick={handelAddLesson}
							disabled={loading}>
							Update Lesson
							{loading && <Loading />}
						</Button>
					</div>
				</div>
			</div>
		</>
	);
};

export default EditLesson;
