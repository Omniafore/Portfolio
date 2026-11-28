import React from 'react';

export const AnimatedBackground: React.FC = () => (
  <div className="hero-atmosphere" aria-hidden="true">
    <div className="hero-orbit">
      {[-26, 6, 38].map((angle) => (
        <i key={angle} style={{ transform: `rotate(${angle}deg)` }} />
      ))}
    </div>
  </div>
);
