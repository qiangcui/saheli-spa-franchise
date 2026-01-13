import React from 'react';
import logoImg from '../resources/logo.png';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-12 h-12" }) => {
  return (
    <img
      src={logoImg}
      alt="Saheli Spa Logo"
      className={`${className} object-contain`}
    />
  );
};