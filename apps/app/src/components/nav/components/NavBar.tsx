'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  AiOutlineSearch,
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineClose,
} from 'react-icons/ai';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogOverlay,
} from '../../ui/dialog';

const NavBar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // For mobile menu toggle

  return (
    <div className="bg-white w-full border-b border-gray-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 lg:px-32">
        {/* Left Side - Logo */}
        <div className="flex items-center"></div>

        {/* Center - Navigation Links (hidden on mobile) */}
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="text-black hover:text-primary">
            Home
          </Link>
          <Link href="/products" className="text-black hover:text-primary">
            Products
          </Link>
          <Link href="/about-us" className="text-black hover:text-primary">
            About Us
          </Link>
          <Link href="/contact" className="text-black hover:text-primary">
            Contact Us
          </Link>
          <Link href="/faqs" className="text-black hover:text-primary">
            FAQs
          </Link>
        </div>

        {/* Right Side - Icons */}
        <div className="flex items-center space-x-6">
          {/* Search Icon with Modal */}
          <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
            <DialogTrigger asChild>
              <AiOutlineSearch
                className="text-black text-xl hover:text-primary cursor-pointer"
                onClick={() => setIsSearchOpen(true)}
              />
            </DialogTrigger>

            <DialogOverlay className="fixed inset-0 bg-black bg-opacity-50" />

            <DialogContent className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-6 max-w-lg w-full shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Search</h2>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-black"
                >
                  ✕
                </button>
              </div>
              <input
                type="text"
                placeholder="Type to search..."
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:border-primary"
              />
            </DialogContent>
          </Dialog>

          {/* Cart Icon */}
          <AiOutlineShoppingCart className="text-black text-xl hover:text-primary cursor-pointer" />

          {/* Hamburger Menu Icon (visible on mobile) */}
          <div className="md:hidden">
            {isMenuOpen ? (
              <AiOutlineClose
                className="text-black text-2xl cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              />
            ) : (
              <AiOutlineMenu
                className="text-black text-2xl cursor-pointer"
                onClick={() => setIsMenuOpen(true)}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu (visible when toggled) */}
      {isMenuOpen && (
        <div className="md:hidden bg-white w-full border-t border-gray-50">
          <div className="flex flex-col items-center py-4 space-y-4">
            <Link
              href="/"
              className="text-black hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-black hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/about-us"
              className="text-black hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="text-black hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Link
              href="/faqs"
              className="text-black hover:text-primary"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQs
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
