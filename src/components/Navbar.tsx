import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BuildButton } from './BuildButton';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { OmniaforeLogo } from './OmniaforeLogo';

interface NavItem {
  name: string;
  href: string;
  isSection: boolean;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '#hero', isSection: true },
  { name: 'About Us', href: '#about', isSection: true },
  { name: 'Services', href: '#services', isSection: true },
  { name: 'Why Us', href: '#why-us', isSection: true },
  { name: 'Projects', href: '/projects', isSection: false },
  { name: 'Contact', href: '#contact', isSection: true },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const menuToggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Keep the current navigation item in sync with the visible section.
  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === '/') {
        const sections = ['contact', 'why-us', 'services', 'about', 'hero'];

        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el && el.getBoundingClientRect().top <= 200) {
            if (sectionId === 'hero') setActiveSection('Home');
            else if (sectionId === 'about') setActiveSection('About Us');
            else if (sectionId === 'services') setActiveSection('Services');
            else if (sectionId === 'why-us') setActiveSection('Why Us');
            else if (sectionId === 'contact') setActiveSection('Contact');
            break;
          }
        }
      } else if (location.pathname === '/projects') {
        setActiveSection('Projects');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 1280px)');
    const close = () => setMobileMenuOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        menuToggle.current?.focus();
      }
    };
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    if (!item.isSection) navigate(item.href);
    else if (location.pathname !== '/') navigate('/' + item.href);
    else document.getElementById(item.href.slice(1))?.scrollIntoView();
    setActiveSection(item.name);
  };

  return (
    <header ref={header} className="site-header">
      <div className="shell nav-row">
        {/* Logo / Wordmark with uploaded emblem */}
        <div onClick={() => setMobileMenuOpen(false)}><OmniaforeLogo /></div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.name;
            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={`relative px-3.5 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 rounded-full flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-surface-card text-primary font-semibold'
                    : 'text-primary-muted hover:text-primary hover:bg-surface'
                }`}
              >
                <span>{item.name}</span>
                {item.name === 'Projects' && (
                  <span className="text-[10px] px-1.5 rounded bg-surface text-accent-purple">
                    NEW
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <BuildButton className="nav-build" onClick={() => setMobileMenuOpen(false)} />

          {/* Mobile Hamburger Toggle */}
          <button
            ref={menuToggle}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-lg bg-surface/80 border border-surface-border text-primary hover:border-accent-purple/50 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="mobile-drawer xl:hidden">
          <div className="shell flex flex-col gap-2">
            <div className="text-xs text-accent-purple tracking-widest uppercase mb-1">
              // NAVIGATION PROTOCOL
            </div>
            {navItems.map((item) => {
              const isActive = activeSection === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-left text-sm sm:text-base font-medium transition-all ${
                    isActive
                      ? 'bg-surface-card text-primary border border-surface-border'
                      : 'text-primary hover:bg-surface/50'
                  }`}
                >
                  <span>{item.name}</span>
                  <span className="text-xs text-accent-purple">
                    {item.name === 'Projects' ? 'ARCHIVE ↗' : '→'}
                  </span>
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-surface-border/50">
              <button
                onClick={() => handleNavClick({ name: 'Contact', href: '#contact', isSection: true })}
                className="button-primary w-full text-sm"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
