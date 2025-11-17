import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-transparent">
      <nav className="relative max-w-[var(--max-content-width)] mx-auto flex items-center h-20 px-8">
        <div className="flex items-center h-full">
          <Link to="/" aria-label="Home">
            <img
              src="/src/assets/logo.svg"
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>

        <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[393px] h-[44px] items-center justify-center gap-[32px]">
          <Link
            to="/"
            className="text-base font-medium text-white hover:text-accent"
          >
            Home
          </Link>
          <Link
            to="/features"
            className="text-base font-medium text-white hover:text-accent"
          >
            Product
          </Link>
          <Link
            to="/about"
            className="text-base font-medium text-white hover:text-accent"
          >
            About
          </Link>
          <Link
            to="/gallery"
            className="text-base font-medium text-white hover:text-accent"
          >
            Contact
          </Link>
        </div>

        <div className="ml-auto flex items-center h-full">
          <Button
            variant="ghost"
            className="border border-white text-white px-8 py-2 font-medium rounded hover:bg-white/10"
          >
            Login
          </Button>
        </div>

        <div className="md:hidden ml-auto flex items-center">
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
              Product
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded text-gray-200 hover:bg-white/5"
            >
              About
            </Link>
            <Link
              to="/gallery"
              onClick={() => setOpen(false)}
              className="py-2 px-2 rounded text-gray-200 hover:bg-white/5"
            >
              Contact
            </Link>
            <div className="pt-2 flex gap-3">
              <Button
                variant="ghost"
                className="w-full border border-white text-white"
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
