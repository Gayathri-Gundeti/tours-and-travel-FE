import React, { useEffect } from "react";
import { Testimonials } from "../Home/Testimonials";
import { GiPolarStar } from "react-icons/gi";
import AOS from "aos";
import "aos/dist/aos.css";

import "./About.css";

export const About = () => {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation time
      once: false, // animation repeats every time element enters viewport
    });
  }, []);
  return (
    <>
      <div className="aboutBanner" data-aos="fade-up">About Us</div>
      <div className="container aboutContainer">
        <div className="aboutParaOne" data-aos="fade-right" data-aos-delay="100">
          <span style={{ marginRight: "10px", color: "#1e90ff" }}>
            <GiPolarStar />
          </span>
          At our company, we believe every journey should be unforgettable. From
          weekend getaways to international adventures, we create travel
          experiences that are easy, affordable, and full of memories.
        </div>
        <div className="aboutParaTwo" data-aos="fade-right" data-aos-delay="200">
          <span style={{ marginRight: "10px", color: "#1e90ff" }}>
            <GiPolarStar />
          </span>
          With handpicked destinations, curated itineraries, and trusted travel
          partners, we make sure your trip is smooth from start to finish.
          Whether you're planning your first solo trip or a family vacation,
          we’re here to guide you at every step.
        </div>
        <div className="aboutParaTwo" data-aos="fade-right" data-aos-delay="300">
          <span style={{ marginRight: "10px", color: "#1e90ff" }}>
            <GiPolarStar />
          </span>
          Our mission is simple — to make travel convenient, safe, and
          budget-friendly. With years of experience and a dedicated team, we
          ensure transparency, comfort, and complete satisfaction in every
          journey.
        </div>
        <div className="aboutHighlight" data-aos="zoom-in">
          "Pack your bags — your next adventure starts here."
        </div>
      </div>
      <div>
        <Testimonials />
      </div>
    </>
  );
};
