import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // lock body scroll when menu open (simple)
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-transparent">
      <nav className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2" aria-label="Home">
            <div className="h-8 w-8 bg-gray-700 rounded"></div>
            <span className="text-white font-bold tracking-wide hidden sm:inline">
              Figma Land
            </span>
          </Link>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm text-gray-300 hover:text-white">
            Home
          </Link>
          <Link
            to="/features"
            className="text-sm text-gray-300 hover:text-white"
          >
            Features
          </Link>
          <Link
            to="/gallery"
            className="text-sm text-gray-300 hover:text-white"
          >
            Gallery
          </Link>
          <Link to="/about" className="text-sm text-gray-300 hover:text-white">
            About
          </Link>
          <Button variant="ghost" className="ml-2">
            Login
          </Button>
          <Button variant="primary" className="ml-2">
            Try for Free
          </Button>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center">
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
          >
            <svg
              className="h-6 w-6 text-gray-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      <div
        className={`md:hidden transition-all duration-300 ${
          open ? "max-h-screen" : "max-h-0 overflow-hidden"
        }`}
        role="region"
        aria-hidden={!open}
      >
        <div className="px-4 pt-2 pb-6 bg-surface/90 backdrop-blur-sm">
          <div className="flex flex-col gap-3">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded text-gray-200 hover:bg-white/5"
            >
              Home
            </Link>
            <Link
              to="/features"
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded text-gray-200 hover:bg-white/5"
            >
              Features
            </Link>
            <Link
              to="/gallery"
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded text-gray-200 hover:bg-white/5"
            >
              Gallery
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded text-gray-200 hover:bg-white/5"
            >
              About
            </Link>
            <div className="pt-2 flex gap-3">
              <Button variant="ghost" className="w-full">
                Login
              </Button>
              <Button variant="primary" className="w-full">
                Try
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
