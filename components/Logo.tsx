import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-12 h-12" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      xmlns="http://www.w3.org/2000/svg" 
      fill="none"
      stroke="currentColor"
    >
      {/* Outer Circle */}
      <circle cx="50" cy="50" r="45" strokeWidth="2" />
      
      {/* Stylized Profile Silhouette */}
      <path 
        d="M55 25C40 25 30 35 30 55C30 75 45 80 50 80C65 80 75 70 75 55" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      
      {/* Flowing Hair / Abstract Details */}
      <path 
        d="M75 55C80 40 75 30 65 25C55 20 55 25 55 25" 
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      
      {/* Elegant Leaf/Butterfly Accent */}
      <path 
        d="M30 55C20 55 15 45 20 35C25 25 40 30 40 30" 
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      
      {/* Gentle Eye Detail */}
      <path d="M58 48 Q 63 50 68 48" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};