import react, { useEffect, useState } from "react";
import "./Contactus.css";
import { MdOutlineEmail } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import * as yup from "yup";
import { axiosInstance } from "../../axiosInstance";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

let validationSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email"),
  message: yup.string().required("Message is required"),
});

export function ContactUs() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation time
      once: false, // animation repeats every time element enters viewport
    });
  }, []);

  const [loading, setLoading] = useState(false);
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const response = await axiosInstance.post("/contact/create", values);
        if (response.data.status === "success" || response.status === 200) {
          resetForm();
          toast.success(response.data.message || "Submitted successfully");
        }
      } catch (error) {
        toast.error(error.response.data.message || "Failed to submit form");
      } finally {
        setLoading(false);
      }
    },
  });
  return (
    <>
      {/* {loading && (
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
      )} */}
      <Toaster />

      <div className="contact-container">
        <div className="container">
          <div className="contactGrid">
            <div className="contactLeftContainer">
              <div className="contactLeft" data-aos="fade-right">
                <div className="contactTitle">Contact Us</div>
                <div className="contactList">
                  <span data-aos="fade-right" data-aos-delay="200">
                    {" "}
                    <IoCallOutline />
                    +91 85475xxxxx
                  </span>
                  <span data-aos="fade-right" data-aos-delay="200">
                    <MdOutlineEmail /> tour@gmail.com
                  </span>
                  <span data-aos="fade-right" data-aos-delay="200">
                    <IoLocationOutline />
                    Hyderabad, Telangana.
                  </span>
                </div>
              </div>
            </div>
            <form onSubmit={formik.handleSubmit}>
              <div className="contactRight" data-aos="fade-left">
                <div className="contactGetTitle">Get in Touch</div>
                <div className="contactGetDesc">
                  Feel free to drop us a line below !
                </div>
                <div className="contactInput">
                  <label>
                    Name <span className="text-danger">*</span>
                  </label>
                  <div data-aos="fade-up" data-aos-delay="100">
                    <input
                      type="text"
                      placeholder="Enter your name"
                      name="name"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.name && formik.errors.name && (
                      <div className="text-danger">{formik.errors.name}</div>
                    )}
                  </div>
                </div>
                <div className="contactInput">
                  <label>Email</label>
                  <div data-aos="fade-up" data-aos-delay="100">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      name="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.email && formik.errors.email && (
                      <div className="text-danger">{formik.errors.email}</div>
                    )}
                  </div>
                </div>
                <div className="contactInput">
                  <label>
                    Your Message <span className="text-danger">*</span>
                  </label>
                  <div>
                    <textarea
                      rows={4}
                      placeholder="Type here"
                      name="message"
                      value={formik.values.message}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    ></textarea>
                    {formik.touched.message && formik.errors.message && (
                      <div className="text-danger">{formik.errors.message}</div>
                    )}
                  </div>
                </div>
                <div className="btnContactSend">
                  <button type="submit">
                    {loading ? "Submitting..." : "Send"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
