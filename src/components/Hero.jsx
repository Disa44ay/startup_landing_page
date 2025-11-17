import React from "react";
import Button from "./Button";
import screens from "../assets/screens.png";

export default function Hero() {
  return (
    <section aria-label="Hero" className="relative pt-32 pb-0">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-white mb-6">
            Work at the speed <br />
            <span className="text-accent-2">of thought</span>
          </h1>
          <p className="mt-2 text-lg text-gray-300 max-w-xl mx-auto mb-8">
            Most calendars are designed for teams. Slate is designed for
            freelancers who want a simple way to plan their schedule.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              variant="primary"
              className="px-8 py-3 text-base font-semibold rounded bg-accent text-white hover:bg-accent-2"
            >
              Try For Free
            </Button>
            <Button
              variant="ghost"
              className="px-8 py-3 text-base font-semibold rounded border border-white text-white hover:bg-white/10"
            >
              Learn More
            </Button>
          </div>
          <div className="mb-4" />
        </div>
      </div>
      <div className="relative w-full flex items-center justify-center">
        <div className="w-full">
          <img
            src={screens}
            alt="App screens"
            className="w-full h-auto object-cover"
            style={{
              width: "100vw",
              maxWidth: "100vw",
              minHeight: "300px",
              display: "block",
              margin: "0 auto",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,11,13,0.8) 0%, rgba(11,11,13,0.85) 65%, rgba(11,11,13,1) 100%)",
              zIndex: 1,
              width: "100vw",
              height: "100%",
              top: 0,
              left: 0,
            }}
          />
        </div>
      </div>
    </section>
  );
}
