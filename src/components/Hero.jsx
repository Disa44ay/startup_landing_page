import React from "react";
import Button from "./Button";

export default function Hero() {
  return (
    <section aria-label="Hero" className="relative pt-24">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 min-h-[60vh]">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Work at the speed{" "}
              <span className="text-accent-2">of thought</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-xl mx-auto lg:mx-0">
              A design system crafted for fast teams — simple, scalable, and
              beautiful. Summarize, organize and ship faster.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button variant="primary">Try For Free</Button>
              <Button variant="ghost">Learn More</Button>
            </div>
          </div>

          {/* Visual area */}
          <div className="relative flex items-center justify-center">
            <div className="w-full rounded-xl overflow-hidden shadow-2xl transform sm:scale-[0.95] lg:scale-100 bg-gray-900/30 h-64 flex items-center justify-center">
              {/* Image placeholder */}
            </div>

            <div className="absolute inset-x-0 bottom-[-8rem] pointer-events-none hero-fade h-48"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
