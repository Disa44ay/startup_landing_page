import React from "react";
import TestimonialCard from "./TestimonialCard";

import t1 from "../assets/testimonial_1.png";
import t2 from "../assets/testimonial_2.png";
import t3 from "../assets/testimonial_3.png";
import t4 from "../assets/testimonial_4.png";

const items = [
  {
    id: 1,
    quote:
      "Slate helps you see how many more days you need to work to reach your financial goal for the month and year. Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
    author: "Wade Steward",
    role: "Designer",
    avatar: t1,
  },
  {
    id: 2,
    quote:
      "Slate helps you see how many more days you need to work to reach your financial goal for the month and year. Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
    author: "Philip Watson",
    role: "Designer",
    avatar: t2,
  },
  {
    id: 3,
    quote:
      "Slate helps you see how many more days you need to work to reach your financial goal for the month and year. Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
    author: "Arthur Wilson",
    role: "Designer",
    avatar: t3,
  },
  {
    id: 4,
    quote:
      "Slate helps you see how many more days you need to work to reach your financial goal for the month and year. Slate helps you see how many more days you need to work to reach your financial goal for the month and year.",
    author: "Regina Black",
    role: "Designer",
    avatar: t4,
  },
];

export default function Testimonials({ items: propsItems }) {
  const list = propsItems ?? items;

  return (
    <section aria-labelledby="testimonials-heading" className="py-16">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="testimonials-heading"
          className="text-center text-3xl text-white"
        >
          Testimonials
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {list.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
