import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'dark' | 'white' | 'white-gold';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseClasses = "py-4 px-8 text-base font-bold uppercase tracking-[0.15em] transition-all duration-300 disabled:opacity-50 rounded-sm";
  
  const variants = {
    primary: "bg-gold-500 text-white hover:bg-gold-600 border border-gold-500",
    outline: "bg-transparent text-white border-2 border-white hover:bg-white hover:text-luxury-black",
    dark: "bg-luxury-gray text-white hover:bg-luxury-charcoal border border-luxury-gray hover:border-gold-500",
    white: "bg-white text-luxury-black hover:bg-gray-200 border border-white shadow-lg",
    'white-gold': "bg-luxury-gray text-gold-500 hover:bg-luxury-charcoal border border-luxury-gray shadow-md hover:text-gold-400"
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="mb-4">
      {label && <label className="block text-base font-bold uppercase tracking-widest text-white mb-2">{label}</label>}
      <input 
        className={`w-full bg-luxury-black border border-white/10 p-3 text-base outline-none focus:border-gold-500 transition-colors text-white rounded-sm placeholder-gray-500 ${className}`}
        {...props} 
      />
    </div>
  );
};

export const Section: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  id?: string;
  dark?: boolean; 
  gray?: boolean;
}> = ({ children, className = '', id, dark = false, gray = false }) => {
  let bgClass = 'bg-luxury-black text-white';
  if (dark) bgClass = 'bg-black text-white'; // Darker than standard
  if (gray) bgClass = 'bg-luxury-charcoal text-white'; // Slightly lighter background

  return (
    <section 
      id={id}
      className={`py-20 md:py-28 ${bgClass} ${className}`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {children}
      </div>
    </section>
  );
};

export const Heading: React.FC<{
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}> = ({ title, subtitle, center = false, light = false, className = '' }) => {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''} ${className}`}>
      {subtitle && (
        <span className={`block text-base font-bold uppercase tracking-[0.2em] mb-4 ${light ? 'text-gold-400' : 'text-gold-600'}`}>
          {subtitle}
        </span>
      )}
      <h2 className={`font-heading text-3xl md:text-5xl font-bold uppercase leading-tight tracking-tight text-white`}>
        {title}
      </h2>
      <div className={`h-1 w-16 bg-gold-500 mt-6 ${center ? 'mx-auto' : ''}`} />
    </div>
  );
};

export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export const FlipCard: React.FC<{
  frontTitle: string;
  frontIcon: React.ReactNode;
  backTitle: string;
  backDesc: string;
}> = ({ frontTitle, frontIcon, backTitle, backDesc }) => {
  return (
    <div className="group perspective-1000 w-full h-80 cursor-pointer">
      <div className="relative w-full h-full duration-700 transform-style-3d group-hover:rotate-y-180 transition-transform">
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-luxury-gray shadow-lg border border-white/5 p-8 flex flex-col items-center justify-center text-center rounded-sm">
          <div className="text-gold-500 mb-6 transform group-hover:scale-110 transition-transform duration-500">
            {frontIcon}
          </div>
          <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-white">
            {frontTitle}
          </h3>
          <div className="w-8 h-1 bg-gold-500 mt-4"></div>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gold-600 text-white p-8 flex flex-col items-center justify-center text-center rounded-sm shadow-xl border border-gold-500">
          <h3 className="font-heading text-lg font-bold uppercase tracking-wide mb-4">
            {backTitle}
          </h3>
          <p className="text-base font-sans leading-relaxed opacity-90">
            {backDesc}
          </p>
        </div>
      </div>
    </div>
  );
};

export const CountUp: React.FC<{
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  label: string;
}> = ({ end, duration = 2, suffix = '', prefix = '', label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setDisplayValue(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-4xl md:text-5xl font-heading font-bold text-gold-500 mb-2">
        {prefix}{displayValue.toLocaleString()}{suffix}
      </div>
      <div className="text-base font-bold uppercase tracking-[0.2em] text-white">
        {label}
      </div>
    </div>
  );
};