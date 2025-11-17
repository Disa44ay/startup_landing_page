import React from "react";
import FeatureCard from "./FeatureCard";

const defaultFeatures = [
  {
    title: "A single source of truth",
    description:
      "Centralize your design tokens and components for consistency.",
  },
  {
    title: "Intuitive interface",
    description: "A focused UI that reduces friction while you work.",
  },
  {
    title: "Grid & layout rules",
    description: "Built-in layout helpers to speed up prototyping.",
  },
  {
    title: "Real-time collaboration",
    description: "Invite teammates and co-edit projects with ease.",
  },
];

export default function Features({ items = defaultFeatures }) {
  return (
    <section aria-labelledby="features-heading" className="py-12">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="text-center text-2xl font-bold">
          Features
        </h2>
        <p className="text-center text-gray-400 mt-2 max-w-2xl mx-auto">
          Everything your team needs to build faster and better.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((f, i) => (
            <FeatureCard
              key={i}
              title={f.title}
              description={f.description}
              icon={f.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
