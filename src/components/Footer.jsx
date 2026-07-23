import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPlane,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-3">
              <FaPlane className="text-3xl text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">
                Travel Planner
              </h2>
            </div>

            <p className="mt-5 leading-7">
              Plan smarter, travel farther, and create unforgettable memories
              with our intelligent travel planner.
            </p>

            <div className="flex gap-4 mt-6 text-2xl">

              <a href="#">
                <FaFacebook className="hover:text-cyan-400 transition" />
              </a>

              <a href="#">
                <FaInstagram className="hover:text-cyan-400 transition" />
              </a>

              <a href="#">
                <FaTwitter className="hover:text-cyan-400 transition" />
              </a>

              <a href="#">
                <FaLinkedin className="hover:text-cyan-400 transition" />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link to="/" className="hover:text-cyan-400">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/dashboard" className="hover:text-cyan-400">
                  Dashboard
                </Link>
              </li>

              <li>
                <Link to="/create-trip" className="hover:text-cyan-400">
                  Create Trip
                </Link>
              </li>

              <li>
                <Link to="/profile" className="hover:text-cyan-400">
                  Profile
                </Link>
              </li>

            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">
              Support
            </h3>

            <ul className="space-y-3">
              <li className="hover:text-cyan-400 cursor-pointer">
                Help Center
              </li>

              <li className="hover:text-cyan-400 cursor-pointer">
                FAQs
              </li>

              <li className="hover:text-cyan-400 cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-cyan-400 cursor-pointer">
                Terms & Conditions
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-white text-xl font-bold mb-6">
              Contact
            </h3>

            <p>📍 Hyderabad, India</p>

            <p className="mt-3">
              📧 support@travelplanner.com
            </p>

            <p className="mt-3">
              📞 +91 98765 43210
            </p>

          </div>

        </div>

        <hr className="my-10 border-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p>
            © 2026 Travel Planner. All Rights Reserved.
          </p>

          <p>
            Made with ❤️ using React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;