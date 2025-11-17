import React from "react";

export default function FeatureCard({ title, description, icon }) {
  return (
    <article className="bg-surface/60 border border-gray-800 p-5 rounded-xl shadow-sm transition hover:shadow-lg">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center text-accent">
            {icon ?? "★"}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="mt-1 text-sm text-gray-300">{description}</p>
        </div>
      </div>
    </article>
  );
}
