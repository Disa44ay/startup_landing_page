import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Contents from "../components/Contents";
import Gallery from "../components/Gallery";
import Partners from "../components/Partners";
import FeatureMedia from "../components/FeatureMedia";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="bg-darkbg text-gray-100 min-h-screen">
      <Navbar />
      <div className="pt-16">
        <main>
          <Hero />

          <div className="bg-[#181818]">
            <div className="mt-16">
              <Features />
            </div>

            <Contents />

            <Gallery />

            <Partners />

            <Testimonials />

            <FeatureMedia />

            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
