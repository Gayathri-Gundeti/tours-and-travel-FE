import React from "react";
import "./Footer.css";
import { FaInstagram } from "react-icons/fa";
import { AiOutlineFacebook } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="footerContainer">
        <div className="container footerGrid">
          <div className="footerLogo">Tours and Travel</div>
          <div className="footerMenu">
            <span onClick={()=>navigate("/")}>Home</span>
            <span onClick={()=>navigate("/about")}>About Us</span>
            <span onClick={()=>navigate("/explore-view-more")}>Explore</span>
            <span onClick={()=>navigate("/contact-us")}>Contact Us</span>
          </div>
          <div>
            <div className="followText">Follow Us</div>
            <div className="footerIcons">
              <span>
                <FaInstagram />
              </span>
              <span>
                <AiOutlineFacebook />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="copyContainer">Copyright @ Tour 2025</div>
    </>
  );
};
