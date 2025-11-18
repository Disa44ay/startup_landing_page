import React from "react";

import g1 from "../assets/Gallery_1.png";
import g2 from "../assets/Gallery_2.png";
import g3 from "../assets/Gallery_3.png";
import g4 from "../assets/Gallery_4.png";

import r1 from "../assets/Gallery_2nd_row_1.png";
import r2 from "../assets/Gallery_2nd_row_2.png";
import r3 from "../assets/Gallery_2nd_row_3.png";

import m1 from "../assets/gallery_mobile_1.png";
import m2 from "../assets/gallery_mobile_2.png";
import m3 from "../assets/gallery_mobile_3.png";
import m4 from "../assets/gallery_mobile_4.png";

const desktopImagesTop = [g1, g2, g3, g4];
const desktopImagesBottom = [r1, r2, r3];
const mobileImages = [m1, m2, m3, m4];

const Img = ({ src, alt }) => (
  <div className="rounded-xl overflow-hidden shadow-md w-full h-full bg-[#222]">
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </div>
);

export default function Gallery() {
  return (
    <section aria-label="Gallery" className="py-16 md:py-24 text-white">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-center text-3xl">Gallery</h2>

        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 md:mb-16">
          We focus on ergonomics and meeting you where you work.
          <br />
          It's only a keystroke away.
        </p>

        {/* DESKTOP */}
        <div className="hidden sm:block">
          <div className="grid grid-cols-4 gap-5 mb-6">
            {desktopImagesTop.map((src, i) => (
              <div key={`dt-${i}`} className="aspect-[4/3]">
                <Img src={src} alt={`gallery-desktop-top-${i + 1}`} />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-5 mb-12">
            {desktopImagesBottom.map((src, i) => (
              <div key={`db-${i}`} className="aspect-[4/3]">
                <Img src={src} alt={`gallery-desktop-bottom-${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE */}
        <div className="block sm:hidden">
          <div className="grid grid-cols-1 gap-6 mb-12 max-w-md mx-auto">
            {mobileImages.map((src, i) => (
              <div key={`m-${i}`} className="aspect-[4/3] w-full">
                <Img src={src} alt={`gallery-mobile-${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* BUTTON */}
        <div className="flex justify-center">
          <button className="border border-white text-white px-8 py-3 rounded-md text-sm font-medium hover:bg-white hover:text-gray-900 transition-colors">
            See more
          </button>
        </div>
      </div>
    </section>
  );
}
