import React from "react";
import media from "../assets/media-content.png";

export default function FeatureMedia({
  title = "OpenType feature\nand Variable fonts",
  ctaText = "Try For Free",
  ctaHref = "#",
}) {
  return (
    <section className="py-12">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* OUTER CARD WITH HOVER LIFT */}
        <div
          className="
            relative bg-surface/80 border border-gray-800 rounded-[28px]
            overflow-hidden shadow-xl
            transition-transform duration-300 ease-out
            hover:-translate-y-2 hover:shadow-2xl
          "
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            {/* LEFT CONTENT AREA */}
            <div
              className="
                px-8 py-12 lg:py-20 lg:px-16
                flex flex-col items-center lg:items-start
                text-center lg:text-left
              "
            >
              {/* Title */}
              <h3 className="text-white text-4xl sm:text-5xl md:text-6xl font-light leading-tight whitespace-pre-line">
                {title}
              </h3>

              {/* CTA Button */}
              <div className="mt-8 w-full flex justify-center lg:justify-start">
                <a
                  href={ctaHref}
                  className="
                    inline-block px-8 py-3
                    bg-blue-600 text-white font-medium rounded-md
                    shadow-[inset_0_1px_2px_rgba(255,255,255,0.25)]
                    transition-all duration-300
                    hover:bg-blue-500 hover:shadow-[inset_0_1px_3px_rgba(255,255,255,0.4),0_0_18px_rgba(0,76,255,0.4)]
                    active:translate-y-0.5
                  "
                >
                  {ctaText}
                </a>
              </div>
            </div>

            {/* RIGHT IMAGE WITH HOVER EFFECT */}
            <div className="px-6 py-6 flex justify-center lg:justify-end">
              <div
                className="
                  w-[86%] lg:w-[520px] rounded-[18px]
                  overflow-hidden shadow-inner
                  transition-transform duration-300 ease-out
                  hover:scale-[1.03]
                "
              >
                <img
                  src={media}
                  alt="Feature media"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
