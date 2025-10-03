"use client"; // This tells Next.js that this component uses state and runs on the browser

import Link from "next/link"; // Link lets us navigate between pages
import { usePathname } from "next/navigation"; // Lets us know which page we are on
import { useState } from "react"; // Lets us create a variable that can change
import { navLinks } from "../data/navLinks"; // Our list of links like Home, About, Contact

export default function Navbar() {
  const pathname = usePathname(); // Get the current page URL
  const [isOpen, setIsOpen] = useState(false); // Track if mobile menu is open or closed

  return (
    // The main navbar container
    <nav className="bg-gray-800 text-white shadow-md fixed w-full z-50">
      {/* Flex container: puts logo on left, links on right */}
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 py-3">
        
        {/* Logo / Brand */}
        <div className="text-xl font-bold">
          <Link href="/">WarunaSLFI</Link> {/* Clicking logo goes to homepage */}
        </div>

        {/* Desktop Links: hidden on small screens (md = medium devices) */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href} // Each link needs a unique key
              href={link.href} // Where the link goes
              className={`hover:text-gray-300 transition-colors ${
                pathname === link.href ? "text-yellow-400" : "" // Highlight current page
              }`}
            >
              {link.name} {/* Display the link name */}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger Button: visible only on small screens */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)} // Toggle menu open/close
            className="flex flex-col w-6 h-6 justify-between items-center"
          >
            {/* Three lines of hamburger menu */}
            <span
              className={`h-0.5 w-full bg-white transition-transform duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : "" // Turn into X when open
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white transition-opacity duration-300 ${
                isOpen ? "opacity-0" : "opacity-100" // Middle line disappears when open
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white transition-transform duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : "" // Bottom line rotates into X
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu: slides down below navbar */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-gray-800 overflow-hidden transition-max-h duration-300 ease-in-out ${
          isOpen ? "max-h-60" : "max-h-0" // Shows or hides menu
        }`}
      >
        {/* Menu links stacked vertically */}
        <div className="flex flex-col space-y-2 mt-2 px-2 pb-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-3 py-2 rounded hover:bg-gray-700 transition-colors ${
                pathname === link.href ? "bg-gray-700" : "" // Highlight current page
              }`}
              onClick={() => setIsOpen(false)} // Close menu when link clicked
            >
              {link.name} {/* Display link name */}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
