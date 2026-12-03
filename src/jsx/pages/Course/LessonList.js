import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import { Accordion, Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";

const LessonList = () => {
	const { auth } = useSelector((s) => s.authSlice);
	const courseId = useLocation().search?.split("=")[1];
	const courseData = useLocation()?.state?.enrolled[0]?.lessonsCompleted;
	const navigate = useNavigate();

	const [loading, setLoading] = useState(false);
	const [lessonList, setLessonList] = useState([]);
	const videoRefs = useRef([]);
	const [checkedId, setCheckedId] = useState([]);
	const [timeId, setTimeId] = useState([]);

	useEffect(() => {
		const temp = [];
		courseData.map((id) => {
			temp.push(id.lessonId);
		});
		setCheckedId([...temp]);
	}, [courseData]);

	useEffect(() => {
		if (!courseId) navigate(-1);
	}, [courseId]);

	useEffect(() => {
		if (!courseId) return;
		setLoading(true);
		axiosInstance
			.get(`/get-lessons?courseId=${courseId}&filter=`)
			.then(({ data }) => {
				setLoading(false);
				setLessonList(data.data);
				// console.log(data.data);
			})
			.catch((e) => {
				console.log(e);
				if (e?.response?.data?.message === "No lessons found.") {
					setLoading(false);
					setLessonList([]);
				}
			});
	}, [courseId]);

	const updateProcessMultiple = (lessonIds) => {
		const raw = {
			courseId: courseId,
			lessonsCompleted: lessonIds,
		};

		axiosInstance
			.put(`/updateEmployeeProgress`, raw)
			.then(({ data }) => {
				const temp = [];
				data?.data?.lessonsCompleted.map((id) => {
					temp.push(id.lessonId);
				});
				setCheckedId([...temp]);
			})
			.catch((e) => console.log(e));
	};

	const updateProcessSingle = (lessonIds) => {
		const raw = {
			courseId: courseId,
			lessonId: lessonIds,
			action: "add",
		};

		axiosInstance
			.post(`/updateEmployeeProgressOne`, raw)
			.then(({ data }) => {
				const temp = [];
				data?.data?.lessonsCompleted.map((id) => {
					temp.push(id.lessonId);
				});
				setCheckedId([...temp]);
			})
			.catch((e) => {
				if (e.response?.data?.message !== "Lesson is already completed.") console.log(e);
			});
	};

	const checkBoxFun = (i, value) => {
		let tempTimeId = [...timeId];
		tempTimeId.map((t) => clearTimeout(t));

		let temp = [...checkedId];
		if (temp.includes(i)) temp.splice(temp.indexOf(i), 1);
		else temp.push(i);
		setCheckedId([...temp]);

		const tId = setTimeout(() => {
			updateProcessMultiple(temp);
		}, 3000);

		tempTimeId.push(tId);
		setTimeId([...tempTimeId]);
	};

	const check = (i) => (
		<div className={`form-check custom-checkbox ms-2`}>
			<input
				type="checkbox"
				role="button"
				className="form-check-input"
				id={`checkAll${i}`}
				checked={checkedId.includes(i)}
				// checkedId.some(item => item.lessonId === i)
				onClick={(e) => e.stopPropagation()}
				onChange={(e) => {
					e.stopPropagation();
					checkBoxFun(i, e.target.checked);
				}}
			/>
			<label className="form-check-label m-0" role="button" htmlFor={`checkAll${i}`}>
				Make as Completed
			</label>
		</div>
	);

	return (
		<>
			<PageTitle
				activeMenu="Lesson List"
				motherMenu={auth?.userType === "hr" ? "Training & Certification / Course" : "Course"}
				backUrl={auth?.userType === "hr" ? "/course-list" : "/course"}
			/>

			{auth?.userType === "hr" && (
				<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-end text-head">
					<Link className="btn btn-primary font-w600" onClick={() => navigate(`/add-lesson`, { state: courseId })}>
						+ Add Lesson
					</Link>
				</div>
			)}

			{loading ? (
				<div className="py-5" style={{ position: "relative" }}>
					<Loading />
				</div>
			) : lessonList?.length === 0 ? (
				<div className="p-5">
					<h3>No lesson data</h3>
				</div>
			) : (
				<Accordion className="accordion accordion-rounded-stylish accordion-gradient">
					{lessonList.map((d, i) => (
						<Accordion.Item key={i} eventKey={`${i}`}>
							<Accordion.Header
								className="accordion-header accordion-header--primary d-flex"
								onClick={() => updateProcessSingle(d?._id)}>
								<span className="accordion-header-icon"></span>
								<h4 className="accordion-header-text me-1 mb-0 text-white" style={{ width: "3rem" }}>
									#{i + 1}
								</h4>
								{auth?.userType === "employee" && (
									<h4 className="accordion-header-text me-5 mb-0 text-white">{check(d._id)}</h4>
								)}
								<h4 className="accordion-header-text me-5 mb-0 text-white flex-fill">Title : {d?.title}</h4>
								<h4 className="accordion-header-text me-5 mb-0 text-white flex-fill">Duration : {d?.duration}</h4>
								<h4 className="accordion-header-text me-5 mb-0 text-white flex-fill">
									Date : {moment(d?.createdAt).format("DD/MM/YYYY")}
								</h4>
								{auth?.userType === "hr" && (
									<div className="d-flex me-4 justify-content-end flex-fill">
										<h4
											className="accordion-header-text me-0 mb-0 text-white px-3 py-2 bg-danger rounded-pill shadow-sm"
											onClick={(e) => {
												e.stopPropagation();
												navigate(`/edit-lesson`, { state: { lessonData: d, courseId } });
											}}>
											Edit Lesson
										</h4>
									</div>
								)}
								<span className="accordion-header-indicator"></span>
							</Accordion.Header>

							<Accordion.Collapse
								eventKey={`${i}`}
								className="accordion__body"
								onEntering={() => {
									if (d?.documentType === "video") {
										videoRefs.current[i].play();
									}
								}}
								onExiting={() => {
									if (d?.documentType === "video") {
										videoRefs.current[i].pause();
										videoRefs.current[i].currentTime = 0;
									}
								}}>
								<div className="accordion-body d-flex flex-column" style={{ overflow: "hidden" }}>
									<p>{d?.description}</p>

									{d?.documentType === "img" && (
										<img
											src={d?.videoUrl}
											alt=""
											style={{ height: "40vh" }}
											onError={(e) => (e.target.src = "https://picsum.photos/600/600")}
										/>
									)}

									{d?.documentType === "pdf" && (
										<Button
											className="me-2"
											variant="warning btn-rounded"
											onClick={() => window.open(d?.videoUrl, "_blank")}>
											Click to show PDF
										</Button>
									)}

									{d?.documentType === "video" && (
										<video
											controls
											ref={(ref) => (videoRefs.current[i] = ref)}
											style={{ height: "40vh" }}
											src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"></video>
									)}
								</div>
							</Accordion.Collapse>
						</Accordion.Item>
					))}
				</Accordion>
			)}
		</>
	);
};

export default LessonList;
