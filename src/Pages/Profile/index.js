import React, { useState, useEffect, use } from "react";
import img1 from "../../assets/images/deserts/barmer.jpg";
import img2 from "../../assets/images/deserts/bikaner.jpg";
import img3 from "../../assets/images/deserts/jaisalmer.jpg";
import img4 from "../../assets/images/deserts/kutch.jpg";
import img5 from "../../assets/images/deserts/thar.webp";
import { FcLike } from "react-icons/fc";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Rating from "@mui/material/Rating";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";

import "./Profile.css";
import "../Home/Home.css";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";

let validationSchema = yup.object({
  fullname: yup.string().required("Full Name is required"),
  email: yup.string().email("Invalid email"),
  mobile: yup
    .string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
});

export const Profile = () => {
  const [activeMenu, setActiveMenu] = useState("myaccount");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation time
      once: false, // animation repeats every time element enters viewport
    });
  }, []);

  // profile
  async function FetchProfileDetails() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/user/profile");
      if (response.data.status === "success" || response.status === 200) {
        formik.setValues({
          fullname: response.data.data.fullname || "",
          email: response.data.data.email || "",
          mobile: response.data.data.mobile || "",
          gender: response.data.data.gender || "",
          state: response.data.data.state || "",
          city: response.data.data.city || "",
        });
      }
    } catch (error) {
      toast.error(
        error?.response.data?.message || "Failed to fetch profile details",
      );
      console.log(
        error?.response.data?.message || "Failed to fetch profile details",
      );
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    FetchProfileDetails();
  }, []);

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      mobile: "",
      gender: "",
      state: "",
      city: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response = await axiosInstance.put("/user/profile", values);
        if (response.data.status === "success" || response.status === 200) {
          toast.success(
            response.data?.message || "Profile updated successfully!",
          );
          FetchProfileDetails();
        }
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "Failed to update the profile",
        );
        console.log(
          error?.response?.data?.message || "Failed to update the profile",
        );
      } finally {
        setLoading(false);
      }
    },
  });

  const [favouriteList, setFavouriteList] = useState([]);
  async function FetchFavourites() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/favorites");
      if (response.data.status === "success" || response.status === 200) {
        setFavouriteList(response.data.data);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch favourites data",
      );
      console.log(
        error.response?.data?.message || "Failed to fetch favourites data",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    FetchFavourites();
  }, []);
      async function RemoveFromFavourite(place_id) {
      try {
        const response = await axiosInstance.delete(`/favorites/${place_id}`);
        if (response.data.status === "success" || response.status === 200) {
          FetchFavourites();
        }
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "Failed to remove favourites",
        );
        console.log(
          error?.response?.data?.message || "Failed to remove favourites",
        );
      }
    }


  const [bookingData, setBookingData] = useState([]);
  async function FetchBookingDetails() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/bookings");
      if (response.data.status === "success" || response.status === 200) {
        setBookingData(response?.data?.data);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to fetch booking data",
      );
      console.log(
        error?.response?.data?.message || "Failed to fetch booking data",
      );
    }
  }
  useEffect(() => {
    FetchBookingDetails();
  }, []);

  //   modal state
  const [show, setShow] = useState(false);
  const [placeId, setPlaceId] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = (id) => {
    setShow(true);
    setPlaceId(id);
  };

  const [rate, setRate] = useState("");
  const [comment, setComment] = useState("");

  async function handleReviewSubmit() {
    try {
      setLoading(true);
      const payload = {
        place_id: placeId,
        rating: rate,
        comment: comment,
      };
      const response = await axiosInstance.post("/reviews/add", payload);
      if (response.data.status === "success" || response.status === 200) {
        toast.success(
          response.data?.message || "Review submitted successfully!",
        );
        setRate(0);
        setComment("");
        handleClose();
      }
    } catch (error) {
      setRate(0);
      setComment("");
      toast.error(error?.response?.data?.message || "Failed to submit review");
      console.log(error?.response?.data?.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  }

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
      <div className="profileContainer">
        <div className="container">
          <div className="profileTitle" data-aos="fade-up">
            My Profile
          </div>
          <div className="profileSubContainer">
            <div className="profileLeft" data-aos="fade-right">
              <div
                onClick={() => setActiveMenu("myaccount")}
                className={`profileMenu ${
                  activeMenu === "myaccount" ? "active" : ""
                }`}
              >
                My Account
              </div>

              <div
                onClick={() => setActiveMenu("favourite")}
                className={`profileMenu ${
                  activeMenu === "favourite" ? "active" : ""
                }`}
              >
                Favourite
              </div>
              <div
                onClick={() => setActiveMenu("history")}
                className={`profileMenu ${
                  activeMenu === "history" ? "active" : ""
                }`}
              >
                Booking Information
              </div>
            </div>
            <div className="profileRight" data-aos="fade-left">
              {activeMenu === "myaccount" && (
                <form onSubmit={formik.handleSubmit}>
                  <div>
                    <div className="profileInputGrid">
                      <div className="profileInput">
                        <label>
                          Full Name <span className="text-danger">*</span>
                        </label>
                        <div>
                          <input
                            type="text"
                            placeholder="Enter Full Name"
                            name="fullname"
                            value={formik.values.fullname}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.fullname &&
                            formik.touched.fullname && (
                              <div className="text-danger">
                                {formik.errors.fullname}
                              </div>
                            )}
                        </div>
                      </div>
                      <div className="profileInput">
                        <label>Email</label>
                        <div>
                          <input
                            type="email"
                            placeholder="Enter Email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.email && formik.touched.email && (
                            <div className="text-danger">
                              {formik.errors.email}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="profileInputGrid">
                      <div className="profileInput">
                        <label>
                          Mobile Number <span className="text-danger">*</span>
                        </label>
                        <div>
                          <input
                            type="number"
                            placeholder="Enter Mobile Number"
                            name="mobile"
                            value={formik.values.mobile}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.mobile && formik.touched.mobile && (
                            <div className="text-danger">
                              {formik.errors.mobile}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="profileInput">
                        <label>Gender</label>
                        <div className="radioGroup">
                          <label>
                            <input
                              type="radio"
                              name="gender"
                              value="male"
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              checked={formik.values.gender === "male"}
                            />{" "}
                            Male
                          </label>

                          <label>
                            <input
                              type="radio"
                              name="gender"
                              value="female"
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              checked={formik.values.gender === "female"}
                            />{" "}
                            Female
                          </label>
                        </div>
                        {formik.errors.gender && formik.touched.gender && (
                          <div className="text-danger">
                            {formik.errors.gender}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="profileInputGrid">
                      <div className="profileInput">
                        <label>State</label>
                        <div>
                          <input
                            type="text"
                            placeholder="Enter State"
                            name="state"
                            value={formik.values.state}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.state && formik.touched.state && (
                            <div className="text-danger">
                              {formik.errors.state}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="profileInput">
                        <label>City</label>
                        <div>
                          <input
                            type="text"
                            placeholder="Enter City"
                            name="city"
                            value={formik.values.city}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.errors.city && formik.touched.city && (
                            <div className="text-danger">
                              {formik.errors.city}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="btnUpdate">
                      <button type="submit">Update & Save</button>
                    </div>
                  </div>
                </form>
              )}
              {activeMenu === "favourite" && (
                <div>
                  <div className="favoriteGrid">
                    {favouriteList.length > 0 ? (
                      favouriteList?.map((fav) => (
                        <div className="exploreCard">
                          <div>
                            <img src={fav.image} />
                          </div>
                          <div className="exloreCardContent">
                            <div className="d-flex justify-content-between">
                              <span>{fav.name}</span>{" "}
                              <span className="likeIcon" onClick={()=>RemoveFromFavourite(fav.favorite_place_id)}>
                                {" "}
                                <FcLike />
                              </span>
                            </div>
                            <div>{fav.location}</div>
                          </div>
                          <div className="exploreCardPrice">
                            <div>₹ {fav.price}/-</div>
                            <div>
                              <button
                                onClick={() =>
                                  navigate("/book", {
                                    state: { id: fav.favorite_place_id },
                                  })
                                }
                              >
                                Book Now
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div>Favourites List is empty</div>
                    )}
                  </div>
                </div>
              )}
              {activeMenu === "history" && (
                <div>
                  <div className="historyCardGrid">
                    {bookingData.length > 0 ? (
                      bookingData?.map((book) => (
                        <div className="historyCard">
                          <div className="historyCardImg">
                            <img src={book.image} />
                          </div>
                          <div className="historyCardContent">
                            <div>{book.name}</div>
                            <div>{book.location}</div>
                            <div className="btnRateus">
                              <button
                                onClick={() =>
                                  handleShow(book.bookings_place_id)
                                }
                              >
                                Rate Us
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div>Bookings not available</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* rate us modal  */}

        <Modal
          show={show}
          onHide={handleClose}
          centered
          className="rateusModal"
        >
          <Modal.Header closeButton>
            <Modal.Title>Rate Us</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="ratingStar">
              {" "}
              <Rating
                name="simple-uncontrolled"
                value={rate}
                onChange={(event, newValue) => {
                  setRate(newValue);
                }}
              />
            </div>
            <div>
              <label className="writeText">Write a Review</label>
              <div>
                <textarea
                  rows={4}
                  placeholder="Type here"
                  className="reviewTextarea"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                ></textarea>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={handleReviewSubmit}>
              Submit
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};
