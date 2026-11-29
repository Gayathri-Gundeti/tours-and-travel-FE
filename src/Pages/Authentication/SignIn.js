import React, { useState } from "react";
import "../Profile/Profile.css";
import "./SignUp.css";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import * as yup from "yup";
import { axiosInstance } from "../../axiosInstance";

let validationSchema = yup.object({
  mobile: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number")
    .required("Mobile number is required"),
  password: yup.string().required("Password is required"),
});

export const SignIn = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      mobile: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const response = await axiosInstance.post("/user/signin", values);

        if (response.data.status === "success" || response.status === 200) {
          toast.success("Login successful");
          localStorage.setItem("token", response.data.token);
          navigate("/");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to login");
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
            <div className="signTitle">Sign In</div>

            <div className="signInputGrid">
              <div className="signInput">
                <label>Mobile Number</label>
                <div>
                  <input
                    type="text"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    value={formik.values.mobile}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.mobile && formik.errors.mobile && (
                    <div className="text-danger">{formik.errors.mobile}</div>
                  )}
                </div>
              </div>

              <div className="signInput">
                <label>Password</label>
                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.password && formik.errors.password && (
                    <div className="text-danger">{formik.errors.password}</div>
                  )}
                </div>
              </div>
            </div>

            <div className="btnSignUp">
              <button type="submit" disabled={loading}>
                {loading ? "Submitting..." : "Sign In"}
              </button>
            </div>

            <div className="mt-2 text-center">
              Don't have an account? Create New Account{" "}
              <Link to="/signup">SignUp</Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
