import React, { useState } from "react";
import Links from "./Links";
import { Menu, X } from "lucide-react";

const navigationData = [
  { name: "Home", path: "/", id: 1 },
  { name: "About Us", path: "/about", id: 2 },
  { name: "Services", path: "/services", id: 3 },
  { name: "Contact", path: "/contact", id: 4 },
  { name: "Blog", path: "/blog", id: 5 },
];

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = navigationData.map((nav) => <Links key={nav.id} nav={nav} />);

  return (
    <>
      <nav
        className={`flex justify-between items-center pt-7 max-w-7xl lg:mx-auto mx-5 md:py-7 ${
          !isOpen ? "pb-7" : ""
        }`}
      >
        <div className="flex items-center gap-x-3">
          <button
            className="md:hidden p-2 rounded focus:outline-none focus:ring"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>

          {/* Brand */}
          <h3 className="text-2xl font-bold">My Nav</h3>
        </div>

        {/* Desktop menu */}
        <ul className="md:flex hidden gap-x-6">{links}</ul>

        <button className="btn">Sign In</button>
      </nav>

      {/* Mobile overlay (click to close) */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile slide-in menu */}
      <aside
        id="mobile-menu"
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white shadow-lg md:hidden
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h3 className="text-xl font-semibold">Menu</h3>
          <button
            className="p-2 rounded focus:outline-none focus:ring"
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
          >
            <X />
          </button>
        </div>

        <ul className="px-4 py-4 space-y-3">{links}</ul>

        <div className="px-4 pt-2">
          <button className="btn w-full">Sign In</button>
        </div>
      </aside>
    </>
  );
};

export default Navbar1;
