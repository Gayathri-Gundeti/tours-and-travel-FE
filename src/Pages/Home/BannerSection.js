import React, { useEffect } from "react";
import bannerImg from "../../assets/images/homeBanner.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

export const HomeBannerSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation time
      once: false, // animation repeats every time element enters viewport
    });
  }, []);
  return (
    <div className="container">
      <div className="bannerGrid ">
        <div className="bannerContent">
          <div className="bannerTitle" data-aos="fade-right">
            Visit The Most{" "}
            <span style={{ color: "#1e90ff" }}>Beautiful Places</span> In India
          </div>
          <div className="bannerDesc">
            “From deserts to beaches, mountains to temples — your next journey
            awaits.”
          </div>
          <ul className="banner-features">
            <li>✔ Best Price Guarantee</li>
            <li>✔ Verified Destinations</li>
            <li>✔ Secure Booking</li>
          </ul>
      
          <div className="bannerBtnExplore">
          <Link to="/explore-view-more"><button>Explore</button></Link>
          </div>
        </div>
        <div className="bannerImg" data-aos="fade-left">
          <img src={bannerImg} />
        </div>
      </div>
    </div>
  );
};
