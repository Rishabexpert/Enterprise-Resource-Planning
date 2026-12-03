import React from "react";

const Loading = () => {
	return (
		<div
			style={{
				// border: "1px solid red",
				width: "100%",
				height: "100%",
				position: "absolute",
				top: 0,
				left: 0,
			}}>
			<div className="sk-three-bounce" style={{ background: "transparent" }}>
				<div className="sk-child sk-bounce1"></div>
				<div className="sk-child sk-bounce2"></div>
				<div className="sk-child sk-bounce3"></div>
			</div>
		</div>
	);
};

export default Loading;
