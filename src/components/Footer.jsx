import React from "react";

export default function Footer() {
  return (
    <footer className="mt-12 bg-surface/80 border-t border-gray-800">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-gray-700 rounded"></div>
            <div>
              <div className="font-semibold">Figma Land</div>
              <div className="text-sm text-gray-400">
                Design system & components
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            <div>
              <h4 className="text-sm font-semibold">Product</h4>
              <ul className="mt-2 text-sm text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Docs</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold">Company</h4>
              <ul className="mt-2 text-sm text-gray-400">
                <li>About</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-6 text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between">
          <div>
            © {new Date().getFullYear()} Figma Land. All rights reserved.
          </div>
          <div className="mt-3 md:mt-0">Made with ♥ for fast teams.</div>
        </div>
      </div>
    </footer>
  );
}
