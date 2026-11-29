import React, { useState, useEffect } from "react";
import "../Home/Home.css";
import "./ExploreViewMore.css";
import img1 from "../../assets/images/deserts/barmer.jpg";
import img2 from "../../assets/images/deserts/bikaner.jpg";
import img3 from "../../assets/images/deserts/jaisalmer.jpg";
import img4 from "../../assets/images/deserts/kutch.jpg";
import img5 from "../../assets/images/deserts/thar.webp";
import { IoSearchOutline } from "react-icons/io5";
import { FcLike } from "react-icons/fc";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";
import { FiHeart } from "react-icons/fi";

export const ExploreViewMore = () => {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [exploreData, setExploreData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  async function FetchExploreData() {
    try {
      if (!searchQuery) {
        setLoading(true);
      }

      const config = {
        params: {
          search: searchQuery,
          category_id: categoryFilter,
        },
      };
      const response = await axiosInstance.get("/places/list", config);
      if (response.data.status === "success" || response.status === 200) {
        setExploreData(response.data.data);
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
  }, [searchQuery, categoryFilter]);

  async function FetchCategories() {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/category/");
      if (response.data.status === "success" || response.status === 200) {
        setCategoryData(response.data.data);
      }
    } catch (error) {
      toast.error(
        error.response.data.message || "Failed to fetch categories list",
      );
      console.log(
        error.response.data.message || "Failed to fetch categories list",
      );
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    FetchCategories();
  }, []);

  async function AddToFavourite(place_id) {
    try {
      const payload={
        place_id:place_id
      }
      const response = await axiosInstance.post("/favorites/add",payload);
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
      toast.error(error?.response?.data?.message || "Failed to remove favourites");
      console.log(error?.response?.data?.message || "Failed to remove favourites");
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

      <div className="exploreViewContainer container">
        <div
          className="categoryTitle d-flex align-items-center"
          data-aos="fade-up"
        >
          <span
            onClick={() => navigate("/")}
            style={{ cursor: "pointer", marginRight: "10px", fontSize: "20px" }}
          >
            <FaArrowLeftLong />
          </span>{" "}
          Explore Destinations
        </div>
        <div className="categoryDesc" data-aos="fade-up" data-aos-delay="100">
          Explore the best of India, from mountains to beaches.
        </div>
        {/* search  */}
        <div className="searchGrid">
          <div className="searchContainer">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div>
              <span className="iconSearch">
                <IoSearchOutline />
              </span>
            </div>
          </div>
          <div className="categoryDropdown">
            <div>Category Wise</div>
            <select onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All</option>
              {categoryData.map((cat) => (
                <option value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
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
                    <span>{exp.name}</span>
                    {exp.is_favourite ? (
                      <span className="likeIcon" onClick={()=>RemoveFromFavourite(exp.id)}>
                        <FcLike />
                      </span>
                    ) : (
                      <span className="likeIcon" onClick={()=>AddToFavourite(exp.id)}>
                        <FiHeart />
                      </span>
                    )}
                  </div>
                  <div>{exp.location}</div>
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
        </div>
      </div>
    </>
  );
};
