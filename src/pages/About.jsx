import React from "react";

export default function About() {
  return (
    <main className="pt-28">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold">About</h1>
        <p className="mt-4 text-gray-300">
          This is a small about page. Everything is composed from components in{" "}
          <code>src/components</code>.
        </p>
      </div>
    </main>
  );
}
