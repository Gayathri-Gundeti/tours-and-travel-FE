import React, { useState, useEffect } from "react";
import "../Home/Home.css";
import "../ExploreViewMore/ExploreViewMore.css";
import img1 from "../../assets/images/deserts/barmer.jpg";
import img2 from "../../assets/images/deserts/bikaner.jpg";
import img3 from "../../assets/images/deserts/jaisalmer.jpg";
import img4 from "../../assets/images/deserts/kutch.jpg";
import img5 from "../../assets/images/deserts/thar.webp";
import { IoSearchOutline } from "react-icons/io5";
import { FcLike } from "react-icons/fc";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";
import { FiHeart } from "react-icons/fi";

export const Categories = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = location.state;
  const [categoryData, setCategoryData] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  async function FetchCategories(id) {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/places/category-wise/${id}`);
      if (response.data.status === "success" || response.status === 200) {
        setCategoryData(response.data.data || []);
        setCategoryName(response.data.category_name);
      }
    } catch (error) {
      toast.error(error.response.data.message || "Failed to fetch data list");
      console.log(error.response.data.message || "Failed to fetch data list");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    FetchCategories(id);
  }, [id]);
  async function AddToFavourite(place_id) {
    try {
      const payload = {
        place_id: place_id,
      };
      const response = await axiosInstance.post("/favorites/add", payload);
      if (response.data.status === "success" || response.status === 200) {
        FetchCategories(id);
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
        FetchCategories(id);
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

      <div className="exploreViewContainer container">
        <div
          className="categoryTitle d-flex align-items-center"
          data-aos="fade-up"
        >
          <span
            onClick={() => navigate("/")}
            style={{ cursor: "pointer", marginRight: "5px", fontSize: "20px" }}
          >
            <FaArrowLeftLong />
          </span>
          {categoryName.toUpperCase() || "Category Name"}
        </div>
        <div className="categoryDesc" data-aos="fade-up" data-aos-delay="100">
          Explore the best of India.
        </div>
        {/* search  */}
        {/* <div className="searchGrid">
        <div className="searchContainer">
          <input type="text" placeholder="Search" />
          <div>
            <span className="iconSearch">
              <IoSearchOutline />
            </span>
          </div>
        </div>
        <div className="categoryDropdown">
          <div>Category Wise</div>
          <select>
            <option>Deserts</option>
            <option>Mountains</option>
            <option>Devotional</option>
            <option>Beaches</option>
            <option>Safari & Wildlife</option>
          </select>
        </div>
        <div>{""}</div>
        <div>{""}</div>
      </div> */}
        {/* cards part  */}
        <div className="exploreGrid">
          {categoryData.length > 0 ? (
            categoryData.map((cat) => (
              <div className="exploreCard">
                <div>
                  <img src={cat.image} />
                </div>
                <div className="exloreCardContent">
                  <div className="d-flex justify-content-between">
                    <span>{cat.name}</span>{" "}
                    {cat.is_favourite ? (
                      <span
                        className="likeIcon"
                        onClick={() => RemoveFromFavourite(cat.id)}
                      >
                        <FcLike />
                      </span>
                    ) : (
                      <span
                        className="likeIcon"
                        onClick={() => AddToFavourite(cat.id)}
                      >
                        <FiHeart />
                      </span>
                    )}
                  </div>
                  <div>
                    {cat.location} {`(${cat.rating})`}
                  </div>
                </div>
                <div className="exploreCardPrice">
                  <div>₹ {cat.price}/-</div>
                  <div>
                    <button
                      onClick={() => {
                        navigate("/book", { state: { id: cat.id } });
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
