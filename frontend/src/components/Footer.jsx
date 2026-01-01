import React from 'react';
import { Code2, Heart } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-surface)] border-t border-[var(--color-border)] text-[var(--color-text-muted)] py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center text-[var(--color-text-main)] mb-4">
              {/* <Code2 className="h-8 w-8 text-primary" />
              <span className="ml-2 text-xl font-bold">PROGRAMMERCE</span> */}
              <img src="/images/Logo.png" alt="Programmerce Logo" className="h-8 w-8" />
            <img src="/images/logo-text.png" alt="Programmerce" className="h-6 w-auto" />
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              Empowering businesses with cutting-edge technology solutions. Building the future, one line of code at a time.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-main)] uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cloud Solutions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Consulting</a></li>
            </ul>
          </div>

          <div>
             <h3 className="text-sm font-semibold text-[var(--color-text-main)] uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="about" smooth={true} className="cursor-pointer hover:text-primary transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><Link to="contact" smooth={true} className="cursor-pointer hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-main)] uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2">
               <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-center items-center bg-[var(--color-surface)]">
          <p className="text-sm text-[var(--color-text-muted)]">&copy; {new Date().getFullYear()} Programmer Solutions. All rights reserved.</p>
          {/* <div className="flex items-center mt-4 md:mt-0 text-sm">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-red-500 mx-1 fill-current" />
            <span>by Programmerce Team</span>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
