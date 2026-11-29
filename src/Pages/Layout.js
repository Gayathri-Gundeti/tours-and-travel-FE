import React, { Suspense } from "react";
import { Routes, Route, BrowserRouter, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Preloader } from "../Components/Preloader/Preloader";
import { Header } from "../Components/Header/Header";
import { Footer } from "../Components/Footer/Footer";
import ScrollToTop from "../Components/ScrollToTop";
import { Home } from "./Home";

import { matchPath } from "react-router-dom";
import { ExploreViewMore } from "./ExploreViewMore/ExploreViewMore";
import { ContactUs } from "./Contactus/Contactus";
import { Profile } from "./Profile";
import { About } from "./About/About";
import { Categories } from "./Categories/Categories";
import { SignUp } from "./Authentication/SignUp";
import { SignIn } from "./Authentication/SignIn";
import { BookNow } from "./BookNow/BookNow";

export const Layout = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const location = useLocation();
  const isAuthPage =
    location.pathname === "/signup" || location.pathname === "/signin";

  const token = localStorage.getItem("token");

  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <div>
          {token && !isAuthPage && <Header />}

          <main>
            <Suspense>
              <ScrollToTop />

              <Routes>
                {!token ? (
                  <>
                    <Route path="/" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="*" element={<SignIn />} />
                  </>
                ) : (
                  <>
                    <Route path="/" element={<Home />} />
                    <Route path="/signin" element={<SignIn />} />
                    {/* <Route path="/home" element={<Home />} /> */}
                    <Route path="/book" element={<BookNow />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/categories" element={<Categories />} />
                    <Route
                      path="/explore-view-more"
                      element={<ExploreViewMore />}
                    />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/contact-us" element={<ContactUs />} />

                    <Route path="*" element={<Home />} />
                  </>
                )}
              </Routes>
            </Suspense>
          </main>
          {token && !isAuthPage && <Footer />}
        </div>
      )}
    </>
  );
};
