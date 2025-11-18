import React from "react";

export default function ContentCard({
  title,
  description,
  ctaText,
  imageSrc,
  paddingClass = "p-8",
  imageFitClass = "object-contain",
  buttonClass = "px-6 py-3",
}) {
  return (
    <article
      className={`bg-white rounded-xl shadow-xl ${paddingClass} flex flex-col items-center text-center max-w-[520px] w-full`}
      style={{ height: 520 }}
    >
      <h3 className="text-xl text-gray-900 mb-3">{title}</h3>

      <div className="text-gray-600 mb-4 max-w-[420px] leading-relaxed h-20">
        {description}
      </div>

      <div
        className="w-full flex items-center justify-center mb-4"
        style={{ height: 64 }}
      >
        <button
          className={`bg-[#4F46FF] text-white rounded-md shadow-[0_20px_40px_rgba(79,70,255,0.15)] ${buttonClass}`}
        >
          {ctaText}
        </button>
      </div>

      <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
        {imageSrc && (
          <img
            src={imageSrc}
            alt={title}
            className={`w-full h-full ${imageFitClass} drop-shadow-lg`}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>
    </article>
  );
}
