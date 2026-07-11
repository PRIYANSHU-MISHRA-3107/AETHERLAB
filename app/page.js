import FeatureSection from "@/Components/Features";
import Footer from "@/Components/Footer";
import Hero from "@/Components/Hero"; 
import Purchase from "@/Components/Purchase";
import Showcase from "@/Components/Showcase";
import React from "react";

const Page = () => { 
  return (
    <div className="w-full h-full bg-white">
      <Hero />
      <FeatureSection/>
      <Showcase/>
      <Purchase/>
      <Footer/>
    </div>
  );
};

export default Page;