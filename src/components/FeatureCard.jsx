import React from "react";

export default function FeatureCard({ title, description, icon }) {
  return (
    <article
      className="w-full sm:w-[309px] h-[651px] p-5 bg-surface/60 border border-gray-800 rounded-xl shadow-sm hover:shadow-lg flex flex-col"
      style={{ gap: "25px", transform: "rotate(0deg)", opacity: 1 }}
    >
      <div className="flex items-start gap-4">
        {/* icon container: smaller and force child svg size */}
        <div className="h-5 w-5 rounded-lg bg-white/5 flex items-center justify-center text-accent [&>svg]:h-5 [&>svg]:w-5">
          {icon ?? "★"}
        </div>
        <div className="flex-1">
          <h3 className="text-lg">{title}</h3>
          <p className="mt-1 text-sm text-gray-300">{description}</p>
        </div>
      </div>

      <div className="mt-auto text-sm text-gray-400" />
    </article>
  );
}
