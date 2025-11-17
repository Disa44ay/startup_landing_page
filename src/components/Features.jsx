import React from "react";

export default function Features({ items }) {
  const features = items ?? [
    {
      title: "A single source of truth",
      description:
        "Centralize your design tokens and components for consistency.",
      icon: (
        <svg className="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 12h18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 6v12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Intuitive interface",
      description: "A focused UI that reduces friction while you work.",
      icon: (
        <svg className="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 8v5l3 3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Real-time collaboration",
      description: "Invite teammates and co-edit projects with ease.",
      icon: (
        <svg className="h-6 w-6 text-accent" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 12h6l3-8 3 16 3-10h6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  const primaryFrame = "/src/assets/frame-19.png";
  const fallbackFrame = "/src/assets/frame 19.png";

  return (
    <section aria-labelledby="features-heading" className="py-16">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="text-center text-3xl font-bold">
          Features
        </h2>
        <p className="text-center text-gray-400 mt-3 max-w-2xl mx-auto">
          Everything your team needs to build faster and better.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="relative flex items-center justify-center">
            <div className="w-full rounded-xl overflow-hidden shadow-2xl bg-gray-900/10 flex items-center justify-center">
              <img
                src={primaryFrame}
                alt="Feature frame"
                className="w-full h-auto object-contain max-h-[560px]"
                data-fallback-tried="false"
                onError={(e) => {
                  if (e.currentTarget.dataset.fallbackTried === "false") {
                    e.currentTarget.dataset.fallbackTried = "true";
                    e.currentTarget.src = fallbackFrame;
                    return;
                  }
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="hidden md:block absolute -bottom-8 right-6 w-64 bg-surface/80 border border-gray-800 rounded-lg p-4 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-400">68%</div>
                <div className="text-xs text-gray-400">Engagement</div>
              </div>
              <div className="mt-3 h-20 bg-gradient-to-tr from-transparent to-white/5 rounded flex items-end">
                <div className="w-full h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded"></div>
              </div>
              <div className="mt-3 text-xs text-gray-400">Overview</div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-8">
            {features.map((f, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-white/5">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-gray-400 max-w-md">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
