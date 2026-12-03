import React, { useEffect, useState } from "react";
import { Pagination } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";
import CourseItem from "./CourseItem";

const CourseList = () => {
	const { auth } = useSelector((s) => s.authSlice);

	const [loading, setLoading] = useState(false);
	const [course, setCourse] = useState([]);
	const [pagination, setPagination] = useState({});
	const [page, setPage] = useState(1);
	const [level, setLevel] = useState("");
	const [documentType, setDocumentType] = useState("")

	useEffect(() => {
		if (!auth) return;
		setLoading(true);
		axiosInstance
			.get(`/search-course?jobPosterId=${auth._id}&page=${page}&limit=10&level=${level}&documentType=${documentType}`)
			.then(({ data }) => {
				setLoading(false);
				setCourse(data.data);
				setPagination(data.pagination);
				setPage(data.pagination.page);
			})
			.catch((e) => console.log(e));
	}, [auth, page, level, documentType]);

	const PageNumber = () => {
		const handelPre = () => {
			if (pagination?.page > 1) setPage(page - 1);
		};

		const handelNext = () => {
			if (pagination?.page < pagination?.totalPages) setPage(page + 1);
		};

		let items = [];

		for (let number = 1; number <= pagination?.totalPages; number++) {
			items.push(
				<Pagination.Item key={number} active={number === pagination?.page}>
					{number}
				</Pagination.Item>
			);
		}

		return (
			<div className="d-flex justify-content-end">
				<Pagination className={`mt-4 pagination-gutter pagination-primary`}>
					<li className="page-item page-indicator">
						<Link className="page-link" to="#" onClick={handelPre}>
							<i className="la la-angle-left" />
						</Link>
					</li>
					{items}
					<li className="page-item page-indicator">
						<Link className="page-link" to="#" onClick={handelNext}>
							<i className="la la-angle-right" />
						</Link>
					</li>
				</Pagination>
			</div>
		);
	};

	return (
		<>
			<PageTitle activeMenu="Course List" motherMenu="Training & Certification / Course" />

			<div className="mb-sm-3 d-flex flex-wrap align-items-center justify-content-end gap-3">
				<div className="form-group mb-3">
					<label className="font-w500">Level</label>
					<div className="contact-occupation">
						<select
							role="button"
							className="form-control text-primary"
							defaultValue={level}
							onChange={(e) => setLevel(e.target.value)}>
							<option value="">Any</option>
							<option value="beginner">Beginner</option>
							<option value="intermediate">Intermediate</option>
							<option value="advanced">Advanced</option>
						</select>
					</div>
				</div>

				<div className="form-group mb-3">
					<label className="font-w500">Type</label>
					<div className="contact-occupation">
						<select
							role="button"
							className="form-control text-primary"
							defaultValue={documentType}
							onChange={(e) => setDocumentType(e.target.value)}>
							<option value="">Any</option>
							<option value="draft">Draft</option>
							<option value="published">Published</option>
							<option value="deleted">Deleted</option>
						</select>
					</div>
				</div>
			</div>

			{loading ? (
				<div className="py-5" style={{ position: "relative", background: "#fff" }}>
					<Loading />
				</div>
			) : course?.length === 0 ? (
				<div className="p-5" style={{ position: "relative", background: "#fff" }}>
					<h4>No course data</h4>
				</div>
			) : (
				course?.map((data, index) => <CourseItem data={data} key={index} />)
			)}

			<PageNumber />
		</>
	);
};

export default CourseList;
