import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const OmniaforeLogo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const iconSizeClass = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9 sm:w-10 sm:h-10';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl sm:text-2xl';
  const subtextSize = size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-[11px]' : 'text-[10px]';

  return (
    <Link 
      to="/" 
      className={`group flex items-center gap-2.5 sm:gap-3 select-none transition-all duration-300 ${className}`}
      aria-label="OMNIAFORE Home"
    >
      {/* High-tech Glowing Emblem from attached logo */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className={`relative ${iconSizeClass} flex items-center justify-center`}>
          <img
            src="./logo-transparent.png"
            alt="OMNIAFORE Symbol"
            className="w-full h-full object-contain"
            onError={(e) => {
              // Fallback to logo.png or logo.jpg
              const target = e.currentTarget;
              if (target.src.includes('logo-transparent.png')) {
                target.src = './logo.png';
              }
            }}
          />
        </div>

      </div>

      {/* Typography Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`font-display font-extrabold tracking-wider text-primary group-hover:text-primary transition-colors duration-200 ${textSize}`}>
            OMNIA<span className="text-accent-purple">FORE</span>
          </span>
        </div>
        <span className={`text-primary-muted tracking-[0.22em] uppercase font-medium ${subtextSize}`}>
          Digital Experience Lab
        </span>
      </div>
    </Link>
  );
};
