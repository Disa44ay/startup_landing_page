import React from "react";
import ContentCard from "./ContentCard";

export default function Contents() {
  const description = (
    <>
      Ever wondered if you're too reliant <br />
      on a client for work? Slate helps <br />
      you identify.
    </>
  );

  const cards = [
    {
      title: "Work",
      description,
      ctaText: "Sign Up",
      imageSrc: "./src/assets/content_card_1.png",
      paddingClass: "p-10", // increased padding -> smaller image area
      imageFitClass: "object-contain", // image area smaller
      buttonClass: "px-8 py-3", // larger button to consume vertical space
    },
    {
      title: "Design with real data",
      description,
      ctaText: "Try For Free",
      imageSrc: "./src/assets/content_card_2.png",
      paddingClass: "p-6", // card 2 has slightly less padding to fit a bigger image
      imageFitClass: "object-cover", // image appears larger within the same card size
      buttonClass: "px-5 py-2", // slightly smaller padding for card 2
    },
  ];

  return (
    <section className="py-12">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-normal text-center text-white mb-3">
          Contents
        </h2>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-8">
          We focus on ergonomics and meeting you where you work. <br />
          It's only a keystroke away.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start justify-center">
          {cards.map((c, i) => (
            <div key={i} className="flex justify-center">
              <ContentCard {...c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
