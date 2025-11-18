import React from "react";

export default function Features({ items }) {
  const features = items ?? [
    {
      title: "A single source\nof truth",
      description:
        "When you add work to your Slate calendar we automatically calculate useful insights",
    },
    {
      title: "Intuitive\ninterface",
      description: "A focused UI that reduces friction while you work.",
    },
    {
      title: "Or with\nrules",
      description: "Invite teammates and co-edit projects with ease.",
    },
  ];

  const imagePaths = [
    "/src/assets/1.png",
    "/src/assets/2.png",
    "/src/assets/3.png",
  ];

  const primaryFrame = "/src/assets/frame-19.png";
  const fallbackFrame = "/src/assets/frame 19.png";

  return (
    <section aria-labelledby="features-heading" className="py-16 mb-6">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="text-center text-3xl">
          FEATURES
        </h2>
        <p className="text-center text-gray-400 mt-3 max-w-2xl mx-auto">
          Most calendars are designed for teams. Slate is designed for
          freelancers who want a simple way to plan their schedule.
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
              <div className="mt-3 h-20 rounded flex items-end">
                <div className="w-full h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded"></div>
              </div>
              <div className="mt-3 text-xs text-gray-400">Overview</div>
            </div>
          </div>

          <div className="flex flex-col justify-start gap-6">
            {features.map((f, idx) => {
              const imgSrc = imagePaths[idx] ?? imagePaths[0];
              return (
                <div
                  key={idx}
                  className="w-full bg-[#181818] border border-gray-800 rounded-lg p-6 flex items-start gap-4"
                >
                  <div className="h-10 w-10 rounded-lg overflow-hidden flex-shrink-0 bg-white/5 flex items-center justify-center">
                    <img
                      src={imgSrc}
                      alt={f.title}
                      className="h-full w-full object-cover filter saturate-150 contrast-110 brightness-105"
                      loading="lazy"
                      decoding="async"
                      data-fallback-tried="false"
                      onError={(e) => {
                        if (e.currentTarget.dataset.fallbackTried === "false") {
                          e.currentTarget.dataset.fallbackTried = "true";
                          e.currentTarget.src = `/src/assets/${idx + 1}.png`;
                          return;
                        }
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="text-left flex-1">
                    <h3 className="text-white text-lg leading-tight whitespace-pre-line font-normal">
                      {f.title}
                    </h3>
                    <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
