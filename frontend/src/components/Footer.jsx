import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer 
      className="py-12 px-6"
      style={{ 
        background: 'var(--bg-page)',
        borderTop: '1px solid var(--border-light)'
      }}
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/greenbit-logo.jpg" 
                alt="GreenBit Logo" 
                className="h-8 w-auto object-contain"
              />
              <span className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                GreenBit
              </span>
            </div>
            <p className="body-small" style={{ color: 'var(--text-secondary)' }}>
              Making the Internet Sustainable.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="heading-3 mb-4" style={{ fontSize: '1rem' }}>Quick Links</h3>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="link-text text-sm"
                    style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="heading-3 mb-4" style={{ fontSize: '1rem' }}>Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  background: 'var(--accent-wash)',
                  border: '1px solid var(--border-light)'
                }}
                aria-label="GitHub"
              >
                <Github size={20} color="var(--text-primary)" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  background: 'var(--accent-wash)',
                  border: '1px solid var(--border-light)'
                }}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} color="var(--text-primary)" />
              </a>
              <a
                href="mailto:contact@greenbit.com"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  background: 'var(--accent-wash)',
                  border: '1px solid var(--border-light)'
                }}
                aria-label="Email"
              >
                <Mail size={20} color="var(--text-primary)" />
              </a>
            </div>
          </div>
        </div>

        <div 
          className="pt-8 text-center"
          style={{ borderTop: '1px solid var(--border-light)' }}
        >
          <p className="caption" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} GreenBit. All rights reserved. Building a sustainable digital future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
