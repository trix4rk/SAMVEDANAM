import React from 'react';
import { Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Column 1 - Brand */}
          <div>
            <img 
              src="https://samvedanam.com/wp-content/uploads/2025/09/SMVDM_Logo_V2.1-2048x297.png" 
              alt="Samvedanam Logo" 
              className="h-10 w-auto mb-4"
            />
            <p className="text-slate-400 text-sm leading-relaxed">
              [PLACEHOLDER — Your trusted integrated growth advisory partner for sustainable business transformation and strategic capital solutions across India.]
            </p>
          </div>
          
          {/* Column 2 - Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="/" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="/#our-approach" className="hover:text-amber-500 transition-colors">Our Approach</a></li>
              <li><a href="/#our-team" className="hover:text-amber-500 transition-colors">Team</a></li>
              <li><a href="/careers" className="hover:text-amber-500 transition-colors">Careers</a></li>
            </ul>
          </div>
          
          {/* Column 3 - Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="/investment-banking/fundraising" className="hover:text-amber-500 transition-colors">Fundraising</a></li>
              <li><a href="/investment-banking/mergers-acquisitions" className="hover:text-amber-500 transition-colors">Mergers & Acquisitions</a></li>
              <li><a href="/business-advisory" className="hover:text-amber-500 transition-colors">Business Advisory</a></li>
              <li><a href="/academy" className="hover:text-amber-500 transition-colors">Academy</a></li>
            </ul>
          </div>
          
          {/* Column 4 - Insights & Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4">Insights & Connect</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="/blog" className="hover:text-amber-500 transition-colors">Blog</a></li>
              <li><a href="/reports" className="hover:text-amber-500 transition-colors">Our Reports</a></li>
              <li><a href="/podcasts" className="hover:text-amber-500 transition-colors">Podcasts</a></li>
              <li><a href="/#get-in-touch" className="hover:text-amber-500 transition-colors">Get in Touch</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm text-center md:text-left">
            © 2025 Samvedanam Consulting & Learning Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-3">
            {/* [REPLACE WITH REAL URL] */}
            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
              <Linkedin className="h-5 w-5 text-white" />
            </a>
            {/* [REPLACE WITH REAL URL] */}
            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
              <Instagram className="h-5 w-5 text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
