import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

export const BottomBanner = () => {
  const navigate = useNavigate();
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation time
      once: false, // animation repeats every time element enters viewport
    });
  }, []);
  return (
    <div className="bottomBannerBg" data-aos="fade-up">
      <div>
        <div className="bottomTitle">Let’s Start Your Next Adventure!</div>
        <div className="bottomDesc">
          Reach out to us today and we’ll help you plan the journey of your
          dreams.
        </div>
        <div className="bottomButton">
          <button onClick={()=>navigate("/contact-us")}>Contact Us</button>
        </div>
      </div>
    </div>
  );
};
