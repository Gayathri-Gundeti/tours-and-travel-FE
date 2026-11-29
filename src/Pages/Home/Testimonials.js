import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";

export const Testimonials = () => {
  const [loading, setLoading] = useState(false);
  const [testData, setTestData] = useState([]);

  async function FetchTestimonialData() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/reviews/");
      if (response.data.status === "success" || response.data === 200) {
        setTestData(response.data.data);
      }
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to fetch testimonial data",
      );
      console.log(
        error.response.data.message || "Failed to fetch testimonial data",
      );
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    FetchTestimonialData();
  }, []);

  const chunkArray = (array, size) => {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  };
  const groupedData = chunkArray(testData, 3);
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation time
      once: false, // animation repeats every time element enters viewport
    });
  }, []);
  return (
    <>
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 9999,
          }}
        >
          <Box sx={{ display: "flex" }}>
            <CircularProgress aria-label="Loading…" />
          </Box>
        </div>
      )}
      <Toaster />
      <div className="categoryContainer container">
        <div className="categoryTitle" data-aos="fade-up">
          What Our Clients Say
        </div>
        <div className="categoryDesc" data-aos="fade-up" data-aos-delay="100">
          Real stories from real people who loved their journey with us.
        </div>
        {/* cards part */}
        <Carousel indicators={true} controls={true}>
          {groupedData.map((group, index) => (
            <Carousel.Item key={index}>
              <div className="testGrid">
                {group.map((item, i) => (
                  <div className="testCard" key={i}>
                    <div className="testCardReview">{item.comment}</div>
                    <div className="testCardUser">{item.fullname}</div>
                    <Stack spacing={1}>
                      <Rating value={item.rating} readOnly />
                    </Stack>
                  </div>
                ))}
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </>
  );
};
