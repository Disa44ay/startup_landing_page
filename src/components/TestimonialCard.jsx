import React from "react";

export default function TestimonialCard({ quote, author, role, avatar }) {
  return (
    <article className="relative bg-transparent border border-gray-700 rounded-xl p-6 md:p-8 shadow-sm">
      {/* top: avatar + name */}
      <div className="flex items-start gap-4">
        <img
          src={avatar}
          alt={`${author} avatar`}
          className="h-12 w-12 rounded-full object-cover flex-shrink-0"
        />
        <div>
          <div className="text-sm font-semibold text-white">{author}</div>
          <div className="text-xs text-gray-400 mt-1">{role}</div>
        </div>
      </div>

      {/* quote */}
      <p className="mt-6 text-gray-200 leading-relaxed text-sm">{quote}</p>
    </article>
  );
}
