import React from "react";
import { FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#181818] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Fingertipe</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Examples</li>
              <li>Pricing</li>
              <li>Updates</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Examples</li>
              <li>Pricing</li>
              <li>Updates</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Examples</li>
              <li>Pricing</li>
              <li>Updates</li>
            </ul>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* ADDRESS */}
              <div className="flex items-center gap-3">
                <svg
                  width="26"
                  height="26"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                >
                  <path d="M12 2C7.6 2 4 5.6 4 10c0 5.2 8 14 8 14s8-8.8 8-14c0-4.4-3.6-8-8-8z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span className="text-gray-300">
                  7480 Mockingbird Hill undefined
                </span>
              </div>

              {/* PHONE */}
              <div className="flex items-center gap-3">
                <svg
                  width="26"
                  height="26"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                >
                  <path d="M6.6 2h10.8c1.4 0 2.6 1.2 2.6 2.6v14.8c0 1.4-1.2 2.6-2.6 2.6H6.6c-1.4 0-2.6-1.2-2.6-2.6V4.6C4 3.2 5.2 2 6.6 2z"></path>
                  <circle cx="12" cy="18" r="1"></circle>
                </svg>
                <span className="text-gray-300">(239) 555-0108</span>
              </div>

              {/* SOCIAL ICONS */}
              <div className="flex items-center gap-5 mt-4">
                <FaTwitter size={22} className="text-white cursor-pointer" />
                <FaFacebookF size={22} className="text-white cursor-pointer" />
                <FaLinkedinIn size={22} className="text-white cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
