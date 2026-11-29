import React, { useEffect, useState } from "react";
import desertImg from "../../assets/images/categories/deserts.jpg";
import mountainImg from "../../assets/images/categories/mountains.webp";
import devotionalImg from "../../assets/images/categories/devotional.jpg";
import beachImg from "../../assets/images/categories/beaches.webp";
import safariImg from "../../assets/images/categories/safari.jpg";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import toast, { Toaster } from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { axiosInstance } from "../../axiosInstance";

export const HomeCategories = () => {
  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const navigate = useNavigate();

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
    }finally{
      setLoading(false);
    }
  }
 useEffect(()=>{
  FetchCategories();
 },[])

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
          Categories
        </div>
        <div className="categoryDesc" data-aos="fade-up" data-aos-delay="100">
          Every journey tells a story — discover yours across India’s wonders.
        </div>
        {/* cards part */}
        <div className="categoryGrid">
          {categoryData.length > 0 ? (
            categoryData.map((cat) => (
              <div className="categoryCard" data-aos="zoom-in">
                <div className="categoryCardImg">
                  <img
                    src={cat.image}
                    onClick={() => navigate("/categories",{state:{id:cat.id}})}
                  />
                </div>
                <div className="categoryCardTitle">{cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}</div>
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
