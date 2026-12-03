import React from "react";

const Footer = () => {
  const d = new Date();
  return (
		<div className="footer">
			<div className="copyright">
				<p>
					Copyright © Designed &amp; Developed by{" "}
					<a href="https://www.pods365.com/" target="_blank" rel="noreferrer">
						Pods365
					</a>{" "}
					{d.getFullYear()}
				</p>
			</div>
		</div>
  );
};

export default Footer;
