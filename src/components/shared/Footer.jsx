import React from "react";
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} Open Source Kashmir</span>
        <nav className="flex gap-4">
          <NavLink className="hover:text-gray-900" to="/about">About</NavLink>
          <NavLink className="hover:text-gray-900" to="/resources">Resources</NavLink>
          <NavLink className="hover:text-gray-900" to="/community">Community</NavLink>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
