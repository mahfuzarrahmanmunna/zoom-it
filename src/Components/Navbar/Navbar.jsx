// src/components/Navbar.jsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];

    const linkClasses = `transition duration-200 ease-in-out px-3 py-2 rounded-md hover:bg-gray-100 hover:text-blue-600`;

    return (
        <nav className="bg-white shadow-xs fixed top-0 left-0 w-full z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo */}
                <NavLink
                    to="/"
                    className="text-2xl font-bold tracking-tight text-blue-600"
                >
                    <img src="https://i.ibb.co.com/LX6YJr11/logo1.png" alt="" className="w-36" />
                </NavLink>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-6">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `${isActive ? "text-blue-600 font-semibold underline underline-offset-4" : "text-gray-700"} ${linkClasses}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Hamburger Icon */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden p-2 rounded hover:bg-gray-100 transition"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            <div
                className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden bg-white shadow-sm ${isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="flex flex-col px-4 py-4 space-y-3">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `${isActive ? "text-blue-600 font-semibold underline underline-offset-4" : "text-gray-700"} ${linkClasses}`
                            }
                            onClick={() => setIsOpen(false)} // Auto close menu
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
