import React from "react";

const logos = [
  "/src/assets/logos_apple-app-store.png",
  "/src/assets/logos_apiary.png",
  "/src/assets/logos_android-icon.png",
  "/src/assets/logos_basecamp.png",
  "/src/assets/logos_airbnb.png",
  "/src/assets/logos_ibm.png",
];

export default function Partners() {
  return (
    <section className="py-24 md:py-32 text-white">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-center text-3xl">Partners</h2>

        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed">
          We focus on ergonomics and meeting you where you work.
          <br />
          It's only a keystroke away.
        </p>

        {/* Logos */}
        <div className="flex items-center justify-center gap-10 md:gap-16 flex-wrap mb-16">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt={`partner-logo-${i}`}
              className="h-12 md:h-16 object-contain opacity-90 hover:opacity-100 transition"
              loading="lazy"
            />
          ))}
        </div>

        <button className="border border-white text-white px-10 py-3 rounded-md text-sm hover:bg-white hover:text-black transition">
          All Partners
        </button>
      </div>
    </section>
  );
}
