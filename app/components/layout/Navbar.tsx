'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Resume', href: '/resume' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ];
  
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center mb-20 relative z-50"
      >
        {/* Logo - Klik untuk ke Home */}
        <Link href="/">
          <h1 className="text-3xl font-bold font-mono cursor-pointer">
            Fr<span className="text-[#64ffda]">.</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm font-mono transition-colors ${
                pathname === item.href
                  ? 'text-[#64ffda]'
                  : 'text-[#8892b0] hover:text-[#64ffda]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button className="bg-[#64ffda] text-[#0a0a0f] px-6 py-2 rounded-full font-mono text-sm hover:bg-opacity-80 transition">
            Hire me
          </button>
        </div>

        {/* Hamburger Button - Mobile Only */}
        <button
          className="md:hidden flex flex-col gap-1.5 z-50"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#64ffda]"
          />
          <motion.span
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-[#64ffda]"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#64ffda]"
          />
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 w-full h-screen bg-[#0a0a0f]/95 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-2xl font-mono transition-colors ${
                    pathname === item.href
                      ? 'text-[#64ffda]'
                      : 'text-[#8892b0] hover:text-[#64ffda]'
                  }`}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: navItems.length * 0.1 }}
              onClick={() => setIsOpen(false)}
              className="bg-[#64ffda] text-[#0a0a0f] px-8 py-3 rounded-full font-mono text-lg hover:bg-opacity-80 transition mt-4"
            >
              Hire me
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}