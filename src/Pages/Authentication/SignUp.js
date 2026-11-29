import React, { useState } from "react";
import "../Profile/Profile.css";
import "./SignUp.css";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import * as yup from "yup";
import { axiosInstance } from "../../axiosInstance";

let signupSchema = yup.object({
  fullname: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid Email"),
  mobile: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number")
    .required("Mobile number is required"),
  gender: yup.string().required("Select the gender"),
  password: yup.string().required("Password is required"),
});

export const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      mobile: "",
      gender: "",
      password: "",
    },
    validationSchema: signupSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setLoading(true);
        const response = await axiosInstance.post("/user/signup", values);
        if (response.data.status === "success" || response.status === 200) {
          console.log("signup successfull");
          resetForm();
          navigate("/");
        }
      } catch (error) {
        toast.error(error.response.data.message || "Failed to signup");
      } finally {
        setLoading(false);
      }
    },
  });
  return (
    <>
      <Toaster />
      <div className="signUpContainer">
        <form onSubmit={formik.handleSubmit}>
          <div className="signSubContainer">
            <div className="signTitle">Sign Up</div>
            <div className="signInputGrid">
              <div className="signInput">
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
                  />
                  {formik.touched.fullname && formik.errors.fullname && (
                    <div className="text-danger">{formik.errors.fullname}</div>
                  )}
                </div>
              </div>
              <div className="signInput">
                <label>Email</label>
                <div>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <div className="text-danger">{formik.errors.email}</div>
                  )}
                </div>
              </div>
            </div>
            <div className="signInputGrid">
              <div className="signInput">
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
                  />
                  {formik.touched.mobile && formik.errors.mobile && (
                    <div className="text-danger">{formik.errors.mobile}</div>
                  )}
                </div>
              </div>
              <div className="signInput">
                <label>
                  Gender <span className="text-danger">*</span>
                </label>
                <div className="radioGroup">
                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formik.values.gender === "male"}
                      onChange={formik.handleChange}
                    />{" "}
                    Male
                  </label>

                  <label>
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formik.values.gender === "female"}
                      onChange={formik.handleChange}
                    />{" "}
                    Female
                  </label>
                </div>
                {formik.touched.gender && formik.errors.gender && (
                  <div className="text-danger">{formik.errors.gender}</div>
                )}
              </div>
            </div>
            <div className="signInputGrid">
              <div className="signInput">
                <label>
                  Password <span className="text-danger">*</span>
                </label>
                <div>
                  <input
                    type="password"
                    placeholder="Enter Password"
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                  />
                  {formik.touched.password && formik.errors.password && (
                    <div className="text-danger">{formik.errors.password}</div>
                  )}
                </div>
              </div>
            </div>
            <div className="btnSignUp">
              <button type="submit">Submit</button>
            </div>
            <div className="mt-2 text-center">
              Already have an account{" "}
              <Link to="/signin">{loading ? "submitting..." : "SignIn"}</Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
