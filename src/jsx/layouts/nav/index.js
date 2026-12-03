import React, { Fragment, useState } from "react";
import ChatBox from "../ChatBox";
import Header from "./Header";
import NavHeader from "./NavHeader";
import SideBar from "./SideBar";

const JobieNav = ({ title, onClick: ClickToAddEvent, onClick2, onClick3 }) => {
	const [toggle, setToggle] = useState("");
	const onClick = (name) => setToggle(toggle === name ? "" : name);

	return (
		<Fragment>
			<NavHeader />

			<SideBar onClick={() => onClick2()} onClick3={() => onClick3()} />

			<Header
				onNote={() => onClick("chatbox")}
				onNotification={() => onClick("notification")}
				onProfile={() => onClick("profile")}
				toggle={toggle}
				title={title}
				onBox={() => onClick("box")}
				onClick={() => ClickToAddEvent()}
			/>

			<ChatBox onClick={() => onClick("chatbox")} toggle={toggle} />
		</Fragment>
	);
};

export default JobieNav;
