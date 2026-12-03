import React from "react";
import { Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CourseItem = ({ data }) => {
	const { auth } = useSelector((s) => s.authSlice);
	const navigate = useNavigate();

	return (
		<div className="card">
			<div className="card-body">
				<div className="row">
					<div className="col-xl-3 col-lg-6  col-md-6 col-xxl-4">
						<img
							className="img-fluid"
							src={data?.thumbnailUrl}
							alt=""
							onError={(e) => (e.target.src = "https://picsum.photos/500/600")}
						/>
					</div>

					<div className="col-xl-9 col-lg-6  col-md-6 col-xxl-7 col-sm-12">
						<div className="product-detail-content">
							<div className="new-arrival-content pr">
								<h3>{data?.title}</h3>
								<div className="comment-review star-rating">
									<ul>
										{data?.averageRating >= 0 && (
											<li className="star" title="Poor" data-value={1}>
												<i className="fa fa-star fa-fw" />
											</li>
										)}

										{data?.averageRating >= 2 && (
											<li className="star" title="Fair" data-value={2}>
												<i className="fa fa-star fa-fw" />
											</li>
										)}

										{data?.averageRating >= 3 && (
											<li className="star" title="Good" data-value={3}>
												<i className="fa fa-star fa-fw" />
											</li>
										)}

										{data?.averageRating >= 4 && (
											<li className="star" title="Excellent" data-value={4}>
												<i className="fa fa-star fa-fw" />
											</li>
										)}

										{data?.averageRating >= 5 && (
											<li className="star" title="WOW!!!" data-value={5}>
												<i className="fa fa-star fa-fw" />
											</li>
										)}
									</ul>

									<span className="review-text">({data?.reviews.length} reviews) </span>
								</div>

								<div className="d-table mb-2">
									<p className="price float-left d-block">${data?.price}</p>
								</div>

								<p>
									Enrolled: <span className="item">{data?.enrolled.length}</span>
								</p>

								<p>
									Category: <span className="item">{data?.category}</span>
								</p>

								<p>
									Duration: <span className="item">{data?.duration}m</span>
								</p>

								<p>
									Language: <span className="item">{data?.language}</span>
								</p>

								<p>
									Level: <span className="item">{data?.level}</span>
								</p>

								<p>
									Document Type: <span className="item">{data?.documentType}</span>
								</p>

								<p>
									Pre Requisites:&nbsp;&nbsp;
									{data?.prerequisites.map((d, i) => (
										<span key={i} className="badge badge-success light me-1">
											{d}
										</span>
									))}
								</p>

								<p className="text-content">{data?.description}</p>

								<div className="shopping-cart mt-3 d-flex gap-4">
									<Button
										className="btn btn-primary btn-sm"
										onClick={() => navigate(`/lesson-list?id=${data?._id}`,{state:data})}>
										<i className="fa fa-photo-video me-2"></i>
										View Lessons
									</Button>

									{auth?.userType === "hr" && (
										<Button
											className="btn btn-primary btn-sm"
											onClick={() => navigate(`/edit-course`, { state: data })}>
											<i className="fa fa-edit me-2"></i>
											Edit Course
										</Button>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CourseItem;
