import React from "react";
import { HomeBannerSection } from "./BannerSection";
import "./Home.css";
import { HomeCategories } from "./HomeCategories";
import { ExploreDestinations} from "./ExploreDestinations";
import { Testimonials } from "./Testimonials";
import { BottomBanner } from "./BottomBanner";



export const Home = () => {
  return (
    <div className="homeMainContainer">
      <HomeBannerSection />
      <HomeCategories/>
      <ExploreDestinations/>
      <Testimonials/>
      <BottomBanner/>
    </div>
  );
};
