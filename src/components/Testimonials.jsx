import React from "react";
import TestimonialCard from "./TestimonialCard";

const sample = [
  {
    quote: "This changed the way our team ships designs.",
    author: "Dana Lee",
    role: "Product Designer",
  },
  {
    quote: "Faster prototyping and fewer mistakes.",
    author: "Ali Khan",
    role: "Engineering Lead",
  },
  {
    quote: "We love the focus on collaboration and tokens.",
    author: "Sara Park",
    role: "Design Ops",
  },
  { quote: "Beautiful, fast and intuitive.", author: "John Doe", role: "CEO" },
];

export default function Testimonials({ items = sample }) {
  return (
    <section aria-labelledby="testimonials-heading" className="py-12">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="testimonials-heading"
          className="text-center text-2xl font-bold"
        >
          Testimonials
        </h2>
        <p className="text-center text-gray-400 mt-2">
          What people say about our product.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
