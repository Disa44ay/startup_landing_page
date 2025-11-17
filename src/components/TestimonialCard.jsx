import React from "react";

export default function TestimonialCard({ quote, author, role, avatar }) {
  return (
    <figure className="bg-surface/50 border border-gray-800 p-4 rounded-lg">
      <blockquote className="text-gray-200 text-sm">“{quote}”</blockquote>
      <figcaption className="mt-3 flex items-center gap-3">
        <img
          src={avatar ?? "https://via.placeholder.com/48"}
          alt={`${author} avatar`}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <div className="text-sm font-semibold">{author}</div>
          <div className="text-xs text-gray-400">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
