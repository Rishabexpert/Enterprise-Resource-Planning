import React, { useState } from "react";
import { Button, Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageTitle from "../../layouts/PageTitle";
//Images
import { ReactComponent as FilterIcon } from "../../../icons/customIcon/FilterIcon.svg";
import card1 from "./../../../images/task/img1.jpg";
import card2 from "./../../../images/task/img2.jpg";
import card3 from "./../../../images/task/img3.jpg";
import card4 from "./../../../images/task/img4.jpg";
import card5 from "./../../../images/task/img5.jpg";
import card6 from "./../../../images/task/img6.jpg";
import card7 from "./../../../images/task/img7.jpg";
import card8 from "./../../../images/task/img8.jpg";

const CardListBlog = [
	{
		id: 1,
		image: card1,
		Cust_Id: "01234",
		Date_Join: "19/02/2021",
		Cust_Name: "Munaroh Steffani",
		Location: "India",
	},
	{
		id: 2,
		image: card2,
		Cust_Id: "01235",
		Date_Join: "20/03/2021",
		Cust_Name: "Geovanny Anderson",
		Location: "London ",
	},
	{
		id: 3,
		image: card3,
		Cust_Id: "01236",
		Date_Join: "21/04/2021",
		Cust_Name: "Louis Ali",
		Location: "Afghanistan",
	},
	{
		id: 4,
		image: card4,
		Cust_Id: "01237",
		Date_Join: "22/05/2021",
		Cust_Name: "Marquezz",
		Location: "Belgium",
	},
	{
		id: 5,
		image: card5,
		Cust_Id: "01238",
		Date_Join: "23/06/2021",
		Cust_Name: "Richard ",
		Location: "Colombia",
	},
	{
		id: 6,
		image: card6,
		Cust_Id: "01239",
		Date_Join: "24/07/2021",
		Cust_Name: "Andrew Stevano",
		Location: "Czechia",
	},
	{
		id: 7,
		image: card7,
		Cust_Id: "01240",
		Date_Join: "25/08/2021",
		Cust_Name: "Cathenna ",
		Location: "El Salvador",
	},
	{
		id: 8,
		image: card8,
		Cust_Id: "01241",
		Date_Join: "26/09/2021",
		Cust_Name: "Hrisovalantis ",
		Location: "Guatemala",
	},
];

const JobList = () => {
	const [filterModal, setFilterModal] = useState(false);
	const [postModal, setPostModal] = useState(false);
	const [contacts, setContacts] = useState(CardListBlog);
	// delete data
	const handleDeleteClick = (contactId) => {
		const newContacts = [...contacts];
		const index = contacts.findIndex((contact) => contact.id === contactId);
		newContacts.splice(index, 1);
		setContacts(newContacts);
	};

	//Add data
	const [addFormData, setAddFormData] = useState({
		Cust_Id: "",
		Date_Join: "",
		Cust_Name: "",
		Location: "",
		image: "",
	});

	const [editModal, setEditModal] = useState(false);

	// Edit function editable page loop
	const [editContactId, setEditContactId] = useState(null);

	// Edit function button click to edit
	const handleEditClick = (event, contact) => {
		event.preventDefault();
		setEditContactId(contact.id);
		const formValues = {
			Cust_Id: contact.Cust_Id,
			Date_Join: contact.Date_Join,
			Cust_Name: contact.Cust_Name,
			Location: contact.Location,
			image: contact.image,
		};
		setEditFormData(formValues);
		setEditModal(true);
	};

	// edit  data
	const [editFormData, setEditFormData] = useState({
		Cust_Id: "",
		Date_Join: "",
		Cust_Name: "",
		Location: "",
		image: "",
	});

	const handleApplyFilter = () => {
		setFilterModal(false);
	};

	return (
		<>
			<PageTitle activeMenu="Job List" motherMenu="HRMS" />
			<div className="mb-sm-5 mb-3 d-flex flex-wrap align-items-center text-head">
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
				{contacts.map((contact, index) => (
					<div className="col-xl-3 col-xxl-4 col-lg-6 col-md-6 col-sm-6" key={index}>
						<div className="card project-boxed">
							<div className="img-bx">
								<img src={contact.image} alt="" className=" me-3 card-list-img w-100" width="130" />
							</div>
							{/* <div className="d-flex pb-3 align-items-center">
								<img src={contact.image} alt="" className="rounded me-3 card-list-img" width="130" /> 
								
							</div> */}
							<div className="card-header align-items-start">
								<div>
									<p className="fs-14 mb-2 text-primary">#{contact.Cust_Id}</p>
									<h6 className="fs-18 font-w500 mb-3">
										<Link to={"#"} className="text-black user-name">
											Build Branding Persona for Etza
										</Link>
									</h6>
									<div className="text-dark fs-14 text-nowrap">
										<i className="fas fa-calendar me-3" aria-hidden="true"></i>Created on Sep 8th, 2023
									</div>
								</div>
								<Dropdown className="dropdown custom-dropdown">
									<Dropdown.Toggle variant="" as="div" className="btn-link icon-false">
										<svg
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none"
											xmlns="http://www.w3.org/2000/svg">
											<path
												d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
												stroke="#342E59"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
											<path
												d="M12 6C12.5523 6 13 5.55228 13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6Z"
												stroke="#342E59"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
											<path
												d="M12 20C12.5523 20 13 19.5523 13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20Z"
												stroke="#342E59"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>{" "}
									</Dropdown.Toggle>
									<Dropdown.Menu alignRight={true} className="dropdown-menu-right">
										<Dropdown.Item onClick={(event) => handleEditClick(event, contact)}>Edit</Dropdown.Item>
										<Dropdown.Item className="text-danger" onClick={() => handleDeleteClick(contact.id)}>
											Delete
										</Dropdown.Item>
									</Dropdown.Menu>
								</Dropdown>
							</div>
							<div className="card-body p-0 pb-3">
								<ul className="list-group list-group-flush">
									<li className="list-group-item">
										<span className="mb-0 title">Deadline Date</span> :
										<span className="text-black ms-2">{contact.Date_Join}</span>
									</li>
									<li className="list-group-item">
										<span className="mb-0 title">Client Name</span> :
										<span className="text-black ms-2">{contact.Cust_Name}</span>
									</li>
									<li className="list-group-item">
										<span className="mb-0 title">Location</span> :
										<span className="text-black desc-text ms-2">{contact.Location}</span>
									</li>
								</ul>
							</div>
						</div>
					</div>
				))}
			</div>
		</>
	);
};

export default JobList;
