import React, { useEffect, useState } from "react";
import img1 from "../../assets/images/deserts/barmer.jpg";
import img2 from "../../assets/images/deserts/bikaner.jpg";
import img3 from "../../assets/images/deserts/jaisalmer.jpg";
import img4 from "../../assets/images/deserts/kutch.jpg";
import img5 from "../../assets/images/deserts/thar.webp";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { FcLike } from "react-icons/fc";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";
import { FiHeart } from "react-icons/fi";

export const ExploreDestinations = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [exploreData, setExploreData] = useState([]);

  async function FetchExploreData() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/places/list");
      if (response.data.status === "success" || response.status === 200) {
        setExploreData(response.data.data.slice(0, 8));
      }
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to fetch explore places",
      );
      console.log(
        error.response.data.message || "Failed to fetch explore places",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    FetchExploreData();
  }, []);

  async function AddToFavourite(place_id) {
    try {
      const payload = {
        place_id: place_id,
      };
      const response = await axiosInstance.post("/favorites/add", payload);
      if (response.data.status === "success" || response.status === 200) {
        FetchExploreData();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add favourites");
      console.log(error?.response?.data?.message || "Failed to add favourites");
    }
  }
  async function RemoveFromFavourite(place_id) {
    try {
      const response = await axiosInstance.delete(`/favorites/${place_id}`);
      if (response.data.status === "success" || response.status === 200) {
        FetchExploreData();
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
      <div className="exploreDestinationContainer">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div className="categoryTitle" data-aos="fade-up">
              Explore Destinations
            </div>
            <div
              className="exploreViewMore"
              onClick={() => navigate("/explore-view-more")}
            >
              View More{" "}
              <span>
                <FaArrowRightLong />
              </span>
            </div>
          </div>
          <div className="categoryDesc" data-aos="fade-up" data-aos-delay="100">
            Explore the best of India, from mountains to beaches.
          </div>

          {/* cards part  */}
          <div className="exploreGrid">
            {exploreData.length > 0 ? (
              exploreData.map((exp) => (
                <div className="exploreCard">
                  <div>
                    <img src={exp.image} />
                  </div>
                  <div className="exloreCardContent">
                    <div className="d-flex justify-content-between">
                      <span>{exp.name} </span>{" "}
                      {exp.is_favourite ? (
                        <span
                          className="likeIcon"
                          onClick={() => RemoveFromFavourite(exp.id)}
                        >
                          <FcLike />
                        </span>
                      ) : (
                        <span
                          className="likeIcon"
                          onClick={() => AddToFavourite(exp.id)}
                        >
                          <FiHeart />
                        </span>
                      )}
                    </div>
                    <div>
                      {exp.location} {exp.rating}
                    </div>
                  </div>
                  <div className="exploreCardPrice">
                    <div>₹ {exp.price}/-</div>
                    <div>
                      <button
                        onClick={() => {
                          navigate("/book", { state: { id: exp.id } });
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div>Data not available</div>
            )}
            {/* <div className="exploreCard" data-aos="fade-up">
              <div>
                <img src={img1} />
              </div>
              <div className="exloreCardContent">
                <div className="d-flex justify-content-between">
                  <span>Jaisalmer</span>{" "}
                  <span className="likeIcon">
                    {" "}
                    <FcLike />
                  </span>
                </div>
                <div>Rajasthan</div>
              </div>
              <div className="exploreCardPrice">
                <div>₹ 2000/-</div>
                <div>
                  <Link to="/book">
                    <button>Book Now</button>
                  </Link>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};
