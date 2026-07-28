import FeatureSection from "@/Components/FeatureSection";
import Footer from "@/Components/Footer";
import Hero from "@/Components/FinalHero"; 
import Purchase from "@/Components/CyberPurchase";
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