import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <section className="py-12">
        <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center">Contents</h2>
          <p className="text-center text-gray-400 mt-2">
            We focus on ergonomics and meeting you where you work.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-surface/60 p-6 rounded-xl">
              <h3 className="font-semibold">Work</h3>
              <p className="mt-2 text-gray-300">
                A simple workspace to manage tasks and projects.
              </p>
              <div className="mt-4">
                <button className="px-4 py-2 bg-accent rounded text-white">
                  Sign Up
                </button>
              </div>
              <div className="mt-4 bg-gray-900/30 h-40 rounded flex items-center justify-center">
                {/* Image placeholder */}
              </div>
            </div>

            <div className="bg-surface/60 p-6 rounded-xl">
              <h3 className="font-semibold">Design with real data</h3>
              <p className="mt-2 text-gray-300">
                Use realistic data in UI previews and prototypes.
              </p>
              <div className="mt-4">
                <button className="px-4 py-2 bg-accent-2 rounded text-white">
                  Try Free
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Gallery */}
      <section aria-label="Gallery" className="py-12">
        <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center">Gallery</h2>
          <p className="text-center text-gray-400 mt-2">
            Snapshots from our designers and users.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded-lg overflow-hidden bg-gray-900/30 h-36 flex items-center justify-center border border-gray-800"
              >
                {/* Image placeholder */}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function About() {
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

function App() {
  return (
    <div className="bg-darkbg text-gray-100 min-h-screen">
      <Navbar />
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Home />} />
          <Route path="/gallery" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
