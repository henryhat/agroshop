// import React from 'react'
// import logo from "../assets/logo.png"
// import {motion} from "framer-motion"

// const Navbar = () => {
//   return (
//     <nav className="bg-[#0f623d] flex items-center justify-between px-6">
//       <img className="w-20" src={logo} alt="company-logo" />
//       <div className="">
//         <ul className="list-none flex gap-12 text-white">
//           <li>Home</li>
//           <li>Shop</li>
//           <li>About</li>
//           <li>Contact</li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../assets/logo.png";
// import { useCart } from "../context/CartContext";

// const navLinks = [
//   { name: "Home", path: "/" },
//   { name: "Shop", path: "/shop" },
//   { name: "About", path: "/about" },
//   { name: "Contact", path: "/#contact" },
// ];

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const { cartCount } = useCart();

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <nav
//       className="sticky top-0 z-50 bg-[#2D6A4F] shadow-md"
//       aria-label="Main Navigation"
//     >
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
//         <Link to="/" onClick={closeMenu}>
//           <img src={logo} alt="Company Logo" className="w-20 object-contain" />
//         </Link>

//         {/* Desktop Navigation */}
//         <ul className="hidden md:flex items-center gap-10 text-white font-medium">
//           {navLinks.map((link) => (
//             <li key={link.name}>
//               <Link
//                 to={link.path}
//                 className="transition-colors duration-300 hover:text-[#E9A61A]"
//               >
//                 {link.name}
//               </Link>
//             </li>
//           ))}
//         </ul>

//         {/* Cart + Mobile Toggle */}
//         <div className="flex items-center gap-4">
//           <Link
//             to="/cart"
//             className="relative text-2xl"
//             aria-label={`Shopping cart with ${cartCount} items`}
//           >
//             🛒
//             {cartCount > 0 && (
//               <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#E9A61A] text-xs font-bold text-[#1C1A14]">
//                 {cartCount}
//               </span>
//             )}
//           </Link>

//           {/* Mobile Menu Button */}
//           <button
//             type="button"
//             aria-label="Toggle navigation menu"
//             aria-expanded={menuOpen}
//             className="text-2xl text-white md:hidden"
//             onClick={() => setMenuOpen((prev) => !prev)}
//           >
//             {menuOpen ? "✕" : "☰"}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <div
//         className={`overflow-hidden transition-all duration-300 md:hidden ${
//           menuOpen ? "max-h-64 border-t border-[#1e4d37]" : "max-h-0"
//         }`}
//       >
//         <ul className="flex flex-col gap-4 bg-[#245a41] px-6 py-4">
//           {navLinks.map((link) => (
//             <li key={link.name}>
//               <Link
//                 to={link.path}
//                 onClick={closeMenu}
//                 className="block text-white transition-colors duration-300 hover:text-[#E9A61A]"
//               >
//                 {link.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  // Navigates to homepage and scrolls to top
  const handleHomeClick = () => {
    closeMenu();
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Navigates to homepage then scrolls to contact section in footer
  const handleContactClick = () => {
    closeMenu();
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#2D6A4F] shadow-md">
      {/* Main Bar */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <img
          src={logo}
          alt="Company Logo"
          className="w-20 object-contain cursor-pointer"
          onClick={handleHomeClick}
        />

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10 text-white font-medium list-none m-0 p-0">
          {/* Home */}
          <li>
            <button
              onClick={handleHomeClick}
              className="text-white hover:text-[#E9A61A] transition-colors duration-300 bg-transparent border-none cursor-pointer font-medium text-base"
            >
              Home
            </button>
          </li>

          {/* Shop */}
          <li>
            <Link
              to="/shop"
              className="text-white hover:text-[#E9A61A] transition-colors duration-300"
            >
              Shop
            </Link>
          </li>

          {/* About */}
          <li>
            <Link
              to="/about"
              className="text-white hover:text-[#E9A61A] transition-colors duration-300"
            >
              About
            </Link>
          </li>

          {/* Contact */}
          <li>
            <button
              onClick={handleContactClick}
              className="text-white hover:text-[#E9A61A] transition-colors duration-300 bg-transparent border-none cursor-pointer font-medium text-base"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Cart + Hamburger */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <Link to="/cart" className="relative text-2xl">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#E9A61A] text-xs font-bold text-[#1C1A14]">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Hamburger — mobile only */}
          <button
            type="button"
            className="text-2xl text-white md:hidden bg-transparent border-none cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-64 border-t border-[#1e4d37]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-4 bg-[#245a41] px-6 py-4 list-none m-0">
          {/* Home */}
          <li>
            <button
              onClick={handleHomeClick}
              className="text-white hover:text-[#E9A61A] transition-colors duration-300 bg-transparent border-none cursor-pointer font-medium"
            >
              Home
            </button>
          </li>

          {/* Shop */}
          <li>
            <Link
              to="/shop"
              onClick={closeMenu}
              className="block text-white hover:text-[#E9A61A] transition-colors duration-300"
            >
              Shop
            </Link>
          </li>

          {/* About */}
          <li>
            <Link
              to="/about"
              onClick={closeMenu}
              className="block text-white hover:text-[#E9A61A] transition-colors duration-300"
            >
              About
            </Link>
          </li>

          {/* Contact */}
          <li>
            <button
              onClick={handleContactClick}
              className="text-white hover:text-[#E9A61A] transition-colors duration-300 bg-transparent border-none cursor-pointer font-medium"
            >
              Contact
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;