import React, { useEffect, useState } from "react";
import img1 from "../../assets/images/deserts/barmer.jpg";
import "./BookNow.css";
import { Link, useLocation } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";
import { useFormik } from "formik";
import * as yup from "yup";

let validationSchema = yup.object({
  name: yup.string().required("Name is required"),
  no_of_people: yup.string().required("No. of People is required"),
  pick_up_location: yup.string().required("Pick up location is required"),
  journey_date: yup.string().required("Journey data is required"),
});

export const BookNow = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const { id } = location.state;
  const [placeDetails, setPlaceDetails] = useState({});

  async function FetchPlaceDetails(id) {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/places/${id}`);
      if (response.data.status === "success" || response.status === 200) {
        setPlaceDetails(response.data.data);
      }
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to fetch place details",
      );
      console.log(
        error.response.data.message || "Failed to fetch place details",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    FetchPlaceDetails(id);
  }, [id]);

  const formik = useFormik({
    initialValues: {
      place_id: id,
      name: "",
      no_of_people: "",
      pick_up_location: "",
      journey_date: "",
      total_price: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const total_price = (
          Number(values.no_of_people) * Number(placeDetails.price)
        ).toFixed(2);

        const payload = {
          ...values,
          total_price,
        };
        const response = await axiosInstance.post("/bookings/create", payload);
        if (response.data.status === "success" || response.status === 200) {
          toast.success(response.data.message || "Form submitted successfully");
          resetForm();
        }
      } catch (error) {
        toast.error(error.response.data.message || "Failed to submit form");
        console.log(error.response.data.message || "Failed to submit form");
      } finally {
        setLoading(false);
      }
    },
  });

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

      <div className="container">
        <div className="bookContainerGrid">
          <div className="bookLeft" data-aos="fade-right">
            <div className="bookLeftImg">
              <img src={placeDetails.image} data-aos="zoom-in" />
            </div>
            <div
              className="bookLeftContent"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <span>Name : </span>
              <span>{placeDetails.name}</span>
            </div>
            <div
              className="bookLeftContent"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <span>Location : </span>
              <span>{placeDetails.location}</span>
            </div>
            <div
              className="bookLeftContent"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <span>About : </span>
              <span>{placeDetails.description}</span>
            </div>
            <div className="bookViewText">
              <Link to="/explore-view-more">
                Explore More <FaArrowRightLong className="ms-2" />
              </Link>
            </div>
          </div>
          <div className="bookRight" data-aos="fade-left">
            <div className="bookRightTitle">Book Your Slot</div>
            <form onSubmit={formik.handleSubmit}>
              <div className="BookInput">
                <label>Name</label> <span className="text-danger">*</span>
                <input
                  type="text"
                  placeholder="Enter Name"
                  name="name"
                  onChange={formik.handleChange}
                  value={formik.values.name}
                ></input>
                {formik.touched.name && formik.errors.name && (
                  <div className="text-danger">{formik.errors.name}</div>
                )}
              </div>
              <div className="BookInput">
                <label>No. of People</label> <span className="text-danger">*</span>
                <input
                  type="number"
                  placeholder="Enter No. of People"
                  name="no_of_people"
                  onChange={formik.handleChange}
                  value={formik.values.no_of_people}
                ></input>
                {formik.touched.no_of_people && formik.errors.no_of_people && (
                  <div className="text-danger">
                    {formik.errors.no_of_people}
                  </div>
                )}
              </div>
              <div className="BookInput">
                <label>Pick Up Location</label> <span className="text-danger">*</span>
                <input
                  type="text"
                  placeholder="Enter Pick Up Location"
                  name="pick_up_location"
                  onChange={formik.handleChange}
                  value={formik.values.pick_up_location}
                ></input>
                {formik.touched.pick_up_location &&
                  formik.errors.pick_up_location && (
                    <div className="text-danger">
                      {formik.errors.pick_up_location}
                    </div>
                  )}
              </div>
              <div className="BookInput">
                <label>Journey Date</label> <span className="text-danger">*</span>
                <input
                  type="date"
                  name="journey_date"
                  onChange={formik.handleChange}
                  value={formik.values.journey_date}
                ></input>
                {formik.touched.journey_date && formik.errors.journey_date && (
                  <div className="text-danger">
                    {formik.errors.journey_date}
                  </div>
                )}
              </div>
              <div className="bookRightPrice">
                <span>Price Per Individual</span> :{" "}
                <span>{placeDetails.price ?? 0}</span>
              </div>
              <div className="bookRightPrice">
                <span>Total Price</span> :{" "}
                <span>
                  {(
                    Number(formik.values.no_of_people || 0) *
                    Number(placeDetails.price || 0)
                  ).toFixed(2)}
                </span>
              </div>
              <div className="bookRightBtn">
                <button type="submit">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
