'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Zap, Heart, Shield, Star } from 'lucide-react';

const Card = ({ title, description, image, iconLink, iconLabel, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x, y });
  };

  const getIconForTitle = (title) => {
    const icons = [Sparkles, Zap, Heart, Shield, Star];
    // Use title to deterministically select an icon
    const hash = title ? title.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0) : 0;
    const index = Math.abs(hash) % icons.length;
    return icons[index];
  };

  const SelectedIcon = getIconForTitle(title);

  return (
    <article 
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#a4c086] via-[#96b377] to-[#8fb070] shadow-xl hover:shadow-2xl transition-all duration-700 hover:scale-[1.02] hover:-rotate-1 p-6 w-[40vw] h-[50vh] md:max-w-[30vw] md:max-h-[50vh] cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      
      {/* Dynamic Mouse Following Spotlight */}
      <div 
        className="absolute pointer-events-none transition-opacity duration-500 ease-out"
        style={{
          left: mousePosition.x - 75,
          top: mousePosition.y - 75,
          opacity: isHovered ? 0.4 : 0,
        }}
      >
        <div className="w-32 h-32 bg-white rounded-full blur-3xl"></div>
      </div>

      {/* Animated Background Patterns */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-20 translate-x-20 group-hover:translate-x-16 group-hover:-translate-y-16 transition-transform duration-1000 ease-out"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-16 -translate-x-16 group-hover:-translate-x-12 group-hover:translate-y-12 transition-transform duration-1000 ease-out delay-150"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-white/30 rounded-full -translate-x-12 -translate-y-12 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-1000 ease-out delay-300"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white/40 rounded-full animate-pulse transition-all duration-1000 group-hover:scale-150 ${
              isHovered ? 'animate-bounce' : ''
            }`}
            style={{
              left: `${20 + i * 15}%`,
              top: `${15 + i * 12}%`,
              animationDelay: `${i * 200}ms`,
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col">
        
        {/* Header with Enhanced Animations */}
        <div className="flex items-start justify-between mb-6 group-hover:transform group-hover:-translate-y-1 transition-transform duration-500">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3 group-hover:gap-3 transition-all duration-300">
              <SelectedIcon className="w-5 h-5 text-white/80 group-hover:text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-500" />
              <span className="text-xs font-bold text-white/80 uppercase tracking-widest group-hover:tracking-[0.2em] transition-all duration-500">
                Premium
              </span>
              <div className="w-0 h-px bg-white/60 group-hover:w-8 transition-all duration-700 delay-200"></div>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight group-hover:leading-snug transition-all duration-300">
              <span className="font-serif italic drop-shadow-lg bg-gradient-to-r from-white via-white to-white/90 bg-clip-text group-hover:from-yellow-100 group-hover:via-white group-hover:to-green-100 transition-all duration-700">
                {title}
              </span>
            </h1>
          </div>
          
          {/* Interactive Icon Link */}
          <a 
            href={iconLink}
            className="group/link relative flex items-center justify-center w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl hover:bg-white/30 transition-all duration-500 hover:rotate-45 hover:scale-125 border border-white/30 hover:border-white/50"
            aria-label={iconLabel}
          >
            <ArrowUpRight className="w-6 h-6 text-white group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-300 group-hover/link:drop-shadow-lg" />
            
            {/* Ripple Effect */}
            <div className="absolute inset-0 rounded-2xl bg-white/0 group-hover/link:bg-white/10 transition-colors duration-300"></div>
            <div className="absolute -inset-2 rounded-3xl border border-white/0 group-hover/link:border-white/30 transition-all duration-500 group-hover/link:scale-110"></div>
          </a>
        </div>

        {/* Enhanced Description */}
        <div className="flex-1 mb-6 group-hover:mb-8 transition-all duration-300">
          <p className="text-white/90 group-hover:text-white font-medium leading-relaxed text-base group-hover:text-lg transition-all duration-500 drop-shadow-sm">
            {description}
          </p>
          
          {/* Reading Progress Indicator */}
          <div className="mt-4 flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`h-0.5 bg-white/30 rounded-full group-hover:bg-white/60 transition-all duration-700`}
                style={{
                  width: `${20 + i * 10}px`,
                  transitionDelay: `${i * 100}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Interactive Bottom Section */}
        <div className="mt-auto transform group-hover:translate-y-0 transition-transform duration-500">
          {image ? (
            <div className="relative h-28 w-full rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm group-hover:h-32 transition-all duration-500 border border-white/20 group-hover:border-white/40">
              <img 
                src={image} 
                alt=""
                className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-black/10 transition-colors duration-500"></div>
              
              {/* Image Overlay Content */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <div className="text-sm font-semibold drop-shadow-md">Preview</div>
                <div className="text-xs opacity-80 group-hover:opacity-100 transition-opacity duration-300">View Details →</div>
              </div>
            </div>
          ) : (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 group-hover:border-white/40 group-hover:bg-white/15 transition-all duration-500">
              <div className="flex items-center justify-between mb-3">
                {/* Enhanced Progress Indicators */}
                <div className="flex items-center gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all duration-700 ${
                        i < 3 
                          ? 'bg-white/80 group-hover:bg-white w-2 group-hover:w-6' 
                          : 'bg-white/30 group-hover:bg-white/60 w-2'
                      }`}
                      style={{ transitionDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>
                
                {/* Status Badge */}
                <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold text-white group-hover:bg-white/30 group-hover:px-4 transition-all duration-500">
                  <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse group-hover:bg-green-200"></div>
                  <span>Active</span>
                </div>
              </div>
              
              {/* Action Text with Animation */}
              <div className="text-white/80 group-hover:text-white text-sm font-semibold transition-all duration-500 group-hover:translate-x-2">
                Explore features 
                <span className="inline-block ml-2 group-hover:ml-3 transition-all duration-300 group-hover:animate-bounce">
                  →
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Hover Overlay Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/0 group-hover:from-white/5 group-hover:via-white/2 group-hover:to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-3xl"></div>
      </div>

      {/* Enhanced Border Effects */}
      <div className="absolute inset-0 rounded-3xl border border-white/20 group-hover:border-white/50 transition-colors duration-500"></div>
      <div className="absolute inset-0 rounded-3xl border-2 border-white/0 group-hover:border-white/20 transition-colors duration-700 scale-105"></div>
      
      {/* Enhanced Corner Accents */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-white/15 to-transparent rounded-br-3xl rounded-tl-3xl group-hover:w-24 group-hover:h-24 transition-all duration-500"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-3xl rounded-br-3xl group-hover:w-20 group-hover:h-20 transition-all duration-500 delay-100"></div>

      {/* Pulse Animation Ring */}
      <div className="absolute -inset-4 rounded-3xl border border-white/0 group-hover:border-white/20 transition-all duration-1000 group-hover:scale-110 group-hover:animate-pulse"></div>
    </article>
  );
};

export default Card;