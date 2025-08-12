import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IoCart } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi"; // Import menu and close icons
import { useCartStore } from '../models/store/cartStore';

const Navbar = () => {
  // State to manage whether the mobile menu is open or not
  const [isOpen, setIsOpen] = useState(false);

  const { totalItemsLength } = useCartStore();

  const activeStyle = "text-blue-300 border-b-2 border-blue-300";
  const inactiveStyle = "hover:text-blue-200 transition-colors";

  // Define navigation links in an array for easier maintenance
  const navLinks = [
    { to: '/', text: 'Home' },
    { to: '/about', text: 'About Us' },
    { to: '/services', text: 'Services' },
    { to: '/contact', text: 'Contact Us' },
    { to: '/chart', text: 'Chart' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false); // Close the mobile menu when a link is clicked
  };

  return (
    <nav className="bg-slate-800 text-white p-6 sticky top-0 left-0 shadow-lg z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Brand/Logo */}
        <Link to="/" className="text-2xl font-bold hover:text-blue-500" onClick={handleLinkClick}>
          MyApp
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
              >
                {link.text}
              </NavLink>
            </li>
          ))}
          {/* Cart Icon for Desktop */}
          <li>
            <Link to="/cart" className="flex items-center space-x-2 hover:text-blue-200 transition-colors">
              <IoCart size={24} />
              {totalItemsLength > 0 && (
                <sup className="bg-blue-600 -ml-2 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {totalItemsLength}
                </sup>
              )}
            </Link>
          </li>
        </ul>

        {/* Hamburger Menu Button for Mobile */}
        <div className="md:hidden flex items-center">
            {/* Cart Icon for Mobile (outside the hamburger toggle) */}
            <Link to="/cart" className="flex items-center mr-4" onClick={handleLinkClick}>
              <IoCart size={24} />
              {totalItemsLength > 0 && (
                <sup className="bg-blue-600 -ml-2 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {totalItemsLength}
                </sup>
              )}
            </Link>
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (conditionally rendered) */}
      {isOpen && (
        <div className="md:hidden mt-4">
          <ul className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
                  onClick={handleLinkClick} // Close menu on click
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;