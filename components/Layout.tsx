import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Instagram, Facebook, Linkedin } from 'lucide-react';
import { NAVIGATION } from '../constants';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './Logo';
import { Button } from './UI';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-white bg-luxury-black">
      {/* Navigation - Dark Background */}
      <nav className="fixed w-full z-50 bg-luxury-black/95 backdrop-blur-sm shadow-sm transition-all duration-300 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
             <Logo className="w-14 h-14 text-gold-500" />
             <div className="flex flex-col items-center justify-center -ml-1">
               <span className="font-script text-4xl text-white leading-none mt-2">
                 Saheli
               </span>
               <span className="text-[10px] uppercase tracking-[0.4em] text-gold-600 font-bold leading-none -mt-1 ml-1">
                 spa
               </span>
             </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <div key={item.path} className="relative group">
                <Link 
                  to={item.path} 
                  className="text-base font-bold tracking-[0.1em] uppercase text-white hover:text-gold-500 transition-colors py-4 inline-block"
                >
                  {item.label}
                  {item.subItems && <ChevronDown className="inline w-3 h-3 ml-1" />}
                </Link>
                
                {/* Dropdown */}
                {item.subItems && (
                  <div className="absolute left-0 top-full pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-luxury-gray shadow-xl rounded-sm py-3 border-t-4 border-gold-500 flex flex-col border border-white/5">
                      {item.subItems.map(sub => (
                        <Link 
                          key={sub.path} 
                          to={sub.path}
                          className="block px-6 py-3 text-base font-bold uppercase tracking-wider text-white hover:bg-white/5 hover:text-gold-500 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link 
              to="/apply" 
              className="ml-4 px-10 py-4 text-base font-bold uppercase tracking-[0.15em] bg-gold-500 text-white hover:bg-gold-600 transition-colors rounded-sm shadow-md hover:shadow-lg"
            >
              Own A Franchise
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden z-50 text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: '100vh' }}
              exit={{ opacity: 0, height: 0 }}
              className="fixed top-0 left-0 w-full bg-luxury-black flex flex-col pt-28 px-6 lg:hidden overflow-y-auto z-40 border-t border-white/10"
            >
              {NAVIGATION.map((item) => (
                <div key={item.path} className="border-b border-white/10 py-4">
                  <div className="flex justify-between items-center" onClick={() => item.subItems && setActiveSubMenu(activeSubMenu === item.label ? null : item.label)}>
                     <Link to={item.subItems ? '#' : item.path} className="text-lg font-heading font-bold text-white uppercase tracking-wider">
                       {item.label}
                     </Link>
                     {item.subItems && <ChevronDown className={`transform transition-transform text-white ${activeSubMenu === item.label ? 'rotate-180' : ''}`} />}
                  </div>
                  
                  {item.subItems && activeSubMenu === item.label && (
                    <div className="mt-4 pl-4 flex flex-col space-y-4 border-l-2 border-gold-600 ml-2">
                      {item.subItems.map(sub => (
                         <Link key={sub.path} to={sub.path} className="text-base font-bold text-white uppercase tracking-wider hover:text-gold-500">
                           {sub.label}
                         </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/apply" className="mt-8 w-full bg-gold-500 text-white py-4 text-center font-bold uppercase tracking-widest rounded-sm">
                Apply Now
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-luxury-black text-white pt-24 pb-10 border-t-4 border-gold-500">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 border-b border-white/10 pb-16">
          <div className="md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <Logo className="w-16 h-16 text-gold-500" />
                <div className="flex flex-col justify-center">
                  <h3 className="font-script text-5xl text-white leading-none mt-2">Saheli</h3>
                  <span className="text-xs uppercase tracking-[0.4em] text-gold-500 text-center -mt-1 ml-2">spa</span>
                </div>
             </div>
             <p className="text-white text-[15.75px] leading-relaxed mb-8 font-sans">
               Redefining beauty through the ancient art of threading. A luxury franchise opportunity for modern entrepreneurs.
             </p>
             <div className="flex space-x-6">
               <a href="#" className="text-white hover:text-gold-500 transition-colors transform hover:scale-110"><Instagram size={22} /></a>
               <a href="#" className="text-white hover:text-gold-500 transition-colors transform hover:scale-110"><Facebook size={22} /></a>
               <a href="#" className="text-white hover:text-gold-500 transition-colors transform hover:scale-110"><Linkedin size={22} /></a>
             </div>
          </div>
          
          <div>
            <h4 className="text-gold-500 uppercase tracking-widest text-[15.75px] font-bold mb-8">Explore</h4>
            <ul className="space-y-4 text-[15.75px] font-bold tracking-wide uppercase text-white">
              <li><Link to="/brand" className="hover:text-gold-500 transition-colors">Our Story</Link></li>
              <li><Link to="/franchise" className="hover:text-gold-500 transition-colors">Franchise Model</Link></li>
              <li><Link to="/franchise/investment" className="hover:text-gold-500 transition-colors">Investment</Link></li>
              <li><Link to="/team" className="hover:text-gold-500 transition-colors">Leadership</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-500 uppercase tracking-widest text-[15.75px] font-bold mb-8">Legal</h4>
            <ul className="space-y-4 text-[15.75px] font-bold tracking-wide uppercase text-white">
              <li><Link to="/privacy-policy" className="hover:text-gold-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-gold-500 transition-colors">Terms of Service</Link></li>
              <li><Link to="/disclaimer" className="hover:text-gold-500 transition-colors">Disclaimer</Link></li>
              <li><Link to="/accessibility" className="hover:text-gold-500 transition-colors">Accessibility</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-500 uppercase tracking-widest text-[15.75px] font-bold mb-8">Contact</h4>
            <address className="not-italic text-[15.75px] text-white space-y-4">
              <p>10890 Dartmouth Ave. #5<br />Denver, CO 80014</p>
              <p><a href="tel:305-592-9229" className="hover:text-gold-500 font-bold">305-592-9229</a></p>
              <p><a href="mailto:skincare108@yahoo.com" className="hover:text-gold-500 font-bold">skincare108@yahoo.com</a></p>
            </address>
            <div className="mt-8">
                <Link to="/apply">
                    <Button variant="white-gold" className="text-[15.75px] py-4 px-8">Own A Franchise</Button>
                </Link>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 pt-10 text-center text-sm uppercase tracking-widest text-white opacity-70">
          &copy; {new Date().getFullYear()} Saheli Spa Franchise. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;