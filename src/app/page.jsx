import ArrivalOffers from "@/components/ArrivalOffers";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PopularProducts from "@/components/PopularProducts";
import Services from "@/components/Services";
import React from "react";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Services />
      <PopularProducts />
      <ArrivalOffers />
      <Footer />
    </div>
  );
};

export default HomePage;
