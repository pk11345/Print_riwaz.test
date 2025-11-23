import React, { useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="bg-gradient-to-r from-pink-500 to-violet-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Left — Logo + Desktop Menu */}
            <div className="flex items-center gap-4">
              <img src="/Main Logo.png" alt="logo" className="h-10 w-auto" />

              {/* Desktop Menu */}
              <div className="hidden md:block">
                <nav className="flex items-center gap-6 text-white/90 font-medium">
                  <a href="#" className="hover:underline">NEW</a>
                  <a href="#" className="hover:underline">Shop</a>
                  <a href="#" className="hover:underline">Catalogue</a>
                  <a href="#" className="hover:underline">Blog</a>
                  <a href="#" className="hover:underline">Contact</a>
                </nav>
              </div>
            </div>

            {/* Right — Search + Account */}
            <div className="flex items-center gap-4">
              {/* Desktop Search */}
              <div className="hidden sm:block">
                <div className="relative">
                  <input
                    className="w-80 py-2 px-4 rounded-full text-sm bg-white/20 placeholder-white/70 focus:outline-none"
                    placeholder="Search for products........"
                  />
                </div>
              </div>

              <button className="bg-white text-violet-700 px-4 py-2 rounded-full text-sm font-semibold hidden md:block">
                My Account
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white text-3xl"
                onClick={() => setOpen(!open)}
              >
                {open ? <IoMdClose/> : <HiMenuAlt3 />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={`md:hidden bg-violet-700/30 backdrop-blur-sm px-6 py-4 transition-all duration-300 
          ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}
        >
          {/* Mobile Search */}
          <input
            className="w-full py-2 px-4 rounded-full text-sm bg-white/20 placeholder-white/70 focus:outline-none mb-4"
            placeholder="Search for products........"
          />

          {/* Mobile Nav Items */}
          <nav className="flex flex-col gap-4 text-white/90 font-medium">
            <a href="#" className="hover:underline">NEW</a>
            <a href="#" className="hover:underline">Shop</a>
            <a href="#" className="hover:underline">Catalogue</a>
            <a href="#" className="hover:underline">Blog</a>
            <a href="#" className="hover:underline">Contact</a>
          </nav>

          <button className="bg-white text-violet-700 px-4 py-2 rounded-full text-sm font-semibold mt-6 w-full">
            My Account
          </button>
        </div>
      </header>
    </>
  );
};

export default Navbar;
