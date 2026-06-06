import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#1C1A14] text-gray-400">
      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 — Brand */}
        <div>
          <img src={logo} alt="AgroShop Logo" className="w-20 mb-4" />
          <p className="text-sm leading-relaxed">
            Your trusted supplier of quality agrochemicals, harvest sacks and
            farm equipment across Nigeria.
          </p>
          {/* Social Links */}
          <div className="flex gap-4 mt-4 text-xl">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E9A61A] transition-colors"
            >
              𝔽
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E9A61A] transition-colors"
            >
              📸
            </a>
            <a
              href="https://wa.me/2348012345678"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E9A61A] transition-colors"
            >
              💬
            </a>
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link to="/" className="hover:text-[#E9A61A] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:text-[#E9A61A] transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 — Categories */}
        <div>
          <h3 className="text-white font-semibold text-base mb-4">
            Categories
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link
                to="/shop"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Agrochemicals
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Harvest Sacks
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Farm Equipment
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Fertilizers
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className="hover:text-[#E9A61A] transition-colors"
              >
                Sprayers
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4 — Contact Info */}
        <div id="contact">
          <h3 className="text-white font-semibold text-base mb-4">
            Contact Us
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-start gap-2">
              <span>📍</span>
              <span>Head Office: 12 Idanre Rd, Idanre, Ondo State, Nigeria</span>
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span>
              <a
                href="tel:+23430727377"
                className="hover:text-[#E9A61A] transition-colors"
              >
                +234 803 0727 377
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span>
              <a
                href="mailto:info@agroshop.ng"
                className="hover:text-[#E9A61A] transition-colors"
              >
                odeyalemumeen@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>🕐</span>
              <span>Mon – Sat: 5:30am – 7pm</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} ©M.M Ventures. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-[#E9A61A] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="hover:text-[#E9A61A] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
