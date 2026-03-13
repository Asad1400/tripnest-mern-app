"use client";

import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const NavbarMobile = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full relative">
      
      {/* Top Navbar */}
      <div className="mx-[5%] my-4 flex items-center justify-between">
        <h1 className="text-4xl text-[#40E0D0]">
          Trip<span className="text-yellow-300">Nest</span>
        </h1>

        <Menu
          size={32}
          onClick={() => setIsOpen(true)}
          className="text-white hover:text-[#40E0D0] transition duration-200 cursor-pointer"
        />
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          {/* Dark Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <div className="fixed top-0 right-0 h-screen w-[80%] bg-white z-50 shadow-lg p-6">
            
            {/* Close Button */}
            <X
              size={28}
              className="absolute top-5 right-5 cursor-pointer text-black hover:text-red-500"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Items */}
            <div className="mt-16 flex flex-col gap-6 text-lg text-gray-700">
              <a href="#" className="hover:text-[#40E0D0]">Home</a>
              <a href="#" className="hover:text-[#40E0D0]">Destinations</a>
              <a href="#" className="hover:text-[#40E0D0]">Packages</a>
              <a href="#" className="hover:text-[#40E0D0]">Contact</a>
            </div>

            {/* Sign In Button */}
            <button className="bg-[#40E0D0] text-white px-8 py-2 hover:bg-[#40D0E0] transition duration-200 cursor-pointer rounded-full mt-8">Sign In</button>
          </div>
        </>
      )}
    </div>
  );
};

export default NavbarMobile;