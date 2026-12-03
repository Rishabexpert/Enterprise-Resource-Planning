import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axiosInstance from "../../../services/AxiosInstance";
import Loading from "../../components/Loading/Loading";
import PageTitle from "../../layouts/PageTitle";
import CourseItem from "./CourseItem";
import { toast } from "react-toastify";

const Course = () => {
	const { auth } = useSelector((s) => s.authSlice);

	const [loading, setLoading] = useState(false);
	const [course, setCourse] = useState([]);

	useEffect(() => {
		if (!auth) return;
		setLoading(true);
		axiosInstance
			.get(`/getEmployeeCourses?employeeId=${auth._id}`)
			.then(({ data }) => {
				setLoading(false);
				setCourse(data.data);
			})
			.catch((e) => {
				setLoading(false);
				console.log(e)
				if(e.response.data.message) toast.error(e.response.data.message)
			});
	}, [auth]);

	return (
		<>
			<PageTitle activeMenu="Course List" motherMenu="Course" />

			{loading ? (
				<div className="py-5" style={{ position: "relative", background: "#fff" }}>
					<Loading />
				</div>
			) : course?.length === 0 ? (
				<div className="p-5" style={{ position: "relative", background: "#fff" }}>
					<h4>No course</h4>
				</div>
			) : (
				course?.map((data, index) => <CourseItem data={data} key={index} />)
			)}
		</>
	);
};

export default Course;
