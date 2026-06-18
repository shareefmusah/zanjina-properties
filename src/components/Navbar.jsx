import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaPhoneAlt } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle transparent to solid transitions on scroll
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

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/#services', isSection: true },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = (e, link) => {
    if (link.isSection) {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/');
        // Wait for navigation before scrolling
        setTimeout(() => {
          const element = document.getElementById('services');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById('services');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const isActive = (path) => {
    if (path.includes('#')) {
      return location.hash === '#services';
    }
    return location.pathname === path && location.hash !== '#services';
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-nav py-4 shadow-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex flex-col items-start select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-brand-orange animate-pulse"></span>
            <span className="font-extrabold text-xl md:text-2xl tracking-wider text-brand-teal">
              ZANJINA
            </span>
          </div>
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.22em] font-semibold text-brand-orange mt-0.5">
            Properties & Agency
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1 hover:text-brand-orange ${
                    isActive(link.path)
                      ? 'text-brand-orange'
                      : isScrolled
                      ? 'text-brand-dark'
                      : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'
                  }`}
                >
                  {link.name}
                  {/* Underline indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-brand-orange transition-all duration-300 ${
                      isActive(link.path) ? 'w-full' : 'w-0'
                    }`}
                  ></span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider py-2.5 px-5 rounded-md transition-all duration-300 ${
              isScrolled
                ? 'bg-brand-teal text-white hover:bg-brand-tealDark hover:shadow-brand-teal/20'
                : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-brand-teal hover:border-white'
            } shadow-lg`}
          >
            <FaPhoneAlt size={10} />
            Talk To Us
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 rounded-md focus:outline-none transition-colors duration-300 ${
            isScrolled ? 'text-brand-dark' : 'text-white'
          }`}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? (
            <HiX size={26} className="text-brand-dark" />
          ) : (
            <HiMenuAlt3 size={26} className={!isScrolled ? "drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]" : ""} />
          )}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-500 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          {/* Mobile Header */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-100">
            <Link to="/" className="flex flex-col items-start select-none" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-brand-orange"></span>
                <span className="font-extrabold text-lg tracking-wider text-brand-teal">
                  ZANJINA
                </span>
              </div>
              <span className="text-[8px] uppercase tracking-[0.2em] font-semibold text-brand-orange mt-0.5">
                Properties & Agency
              </span>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1 rounded-md text-brand-dark hover:bg-gray-50 focus:outline-none"
            >
              <HiX size={24} />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <ul className="flex flex-col gap-5 mt-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  onClick={(e) => {
                    handleLinkClick(e, link);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block text-lg font-medium py-1.5 transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-brand-orange font-bold pl-2 border-l-2 border-brand-orange'
                      : 'text-brand-dark hover:text-brand-orange'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Contact Information */}
        <div className="border-t border-gray-100 pt-6 mt-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
            Contact Partner
          </p>
          <a
            href="tel:+233246859298"
            className="flex items-center gap-3 text-brand-dark hover:text-brand-orange transition-colors duration-300 font-medium mb-3"
          >
            <FaPhoneAlt className="text-brand-orange" size={14} />
            +233 24 685 9298
          </a>
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center bg-brand-teal text-white block py-3 rounded-lg font-medium hover:bg-brand-tealDark transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
