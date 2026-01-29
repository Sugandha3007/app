import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../mockData';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className={`nav-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="flex items-center justify-between w-full px-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/greenbit-logo.jpg" 
              alt="GreenBit Logo" 
              className="h-8 w-auto object-contain"
            />
            <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              GreenBit
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="nav-link"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => scrollToSection('#login')}
              className="btn-secondary"
              style={{ padding: '10px 20px', minHeight: '40px' }}
            >
              Login
            </button>
            <button 
              onClick={() => scrollToSection('#signup')}
              className="btn-primary"
              style={{ padding: '10px 20px', minHeight: '40px' }}
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} color="var(--text-primary)" />
            ) : (
              <Menu size={24} color="var(--text-primary)" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden" style={{ top: '60px' }}>
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div 
            className="relative bg-white shadow-lg p-6 space-y-4"
            style={{ background: 'var(--bg-page)' }}
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left px-4 py-2 rounded-full hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 space-y-3">
              <button 
                onClick={() => scrollToSection('#login')}
                className="btn-secondary w-full"
              >
                Login
              </button>
              <button 
                onClick={() => scrollToSection('#signup')}
                className="btn-primary w-full"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
