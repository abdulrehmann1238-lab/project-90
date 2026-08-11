import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Shield } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page navigate
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Capabilities', path: '/products' },
    { name: 'Government Contracting', path: '/government-contracting' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-brand-border py-3 shadow-subtle'
          : 'bg-brand-bg/80 backdrop-blur-sm py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 bg-brand-navy group-hover:bg-brand-blue transition-colors duration-200 flex items-center justify-center text-white font-extrabold text-lg rounded-precise shadow-subtle">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-brand-navy leading-none">
              REANAE<span className="text-brand-blue font-light ml-0.5">LLC</span>
            </span>
            <span className="text-[10px] font-semibold tracking-widest text-brand-slate uppercase mt-0.5">
              GOVERNMENT PROCUREMENT
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 relative py-1 ${
                  isActive
                    ? 'text-brand-blue font-semibold'
                    : 'text-brand-slate hover:text-brand-navy'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-blue rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <Link
            to="/request-a-quote"
            className="hidden sm:inline-flex items-center space-x-2 bg-brand-navy hover:bg-brand-blue text-white px-4 py-2.5 rounded-precise text-xs font-bold tracking-wide uppercase transition-all duration-200 shadow-subtle group"
          >
            <span>REQUEST A QUOTE</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brand-navy hover:text-brand-blue transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-b border-brand-border px-6 pt-4 pb-8 shadow-elevated"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center justify-between text-base font-semibold py-2 border-b border-brand-border/60 ${
                      location.pathname === link.path
                        ? 'text-brand-blue'
                        : 'text-brand-navy hover:text-brand-blue'
                    }`}
                  >
                    <span className="flex items-center space-x-3">
                      <span className="text-xs font-mono text-brand-slate opacity-60">0{index + 1}</span>
                      <span>{link.name}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-brand-slate" />
                  </Link>
                </motion.div>
              ))}

              <div className="pt-4">
                <Link
                  to="/request-a-quote"
                  className="flex items-center justify-center space-x-2 w-full bg-brand-navy hover:bg-brand-blue text-white py-3 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-subtle"
                >
                  <span>REQUEST A QUOTE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
