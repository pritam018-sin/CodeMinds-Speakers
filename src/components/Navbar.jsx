import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 text-white mix-blend-difference">
            {/* Logo/Product Name */}
            <Link to="/" className="flex items-center gap-2">
                <span><img src="/logo.png" alt="" className='w-10 h-10' /></span>
                <span className="text-2xl font-bold tracking-tighter text-white-500">CodeMinds</span>
            </Link>

            {/* Navigation Links */}
            <ul className="flex items-center gap-8 text-sm font-medium tracking-wide uppercase opacity-80">
                <li>
                    <Link to="/products" className="hover:text-cyan-400 transition-colors duration-300">Products</Link>
                </li>
                <li>
                    <Link to="/story" className="hover:text-cyan-400 transition-colors duration-300">Story</Link>
                </li>
                <li>
                    <Link to="/contact" className="hover:text-cyan-400 transition-colors duration-300">Contact</Link>
                </li>
            </ul>
        </nav>
    );
}
