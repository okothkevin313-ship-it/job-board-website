import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    // Simulate API call
    if (email) {
      setTimeout(() => {
        setMessage('Thank you for subscribing!');
        setEmail('');
      }, 500);
    } else {
      setMessage('Please enter a valid email address.');
    }
  };

  return (
    <footer className="bg-brand-dark text-white">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold">
              Opportunity<span className="text-brand-green">hub</span>
            </h3>
            <p className="text-gray-400 mt-2">Your gateway to career success.</p>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold text-gray-200">Quick Links</h4>
            <ul className="mt-2 space-y-2">
              <li><NavLink to="/blog" className="text-gray-300 hover:text-brand-green transition-colors">Blog</NavLink></li>
              <li><NavLink to="/services" className="text-gray-300 hover:text-brand-green transition-colors">Services</NavLink></li>
              <li><a href="#" className="text-gray-300 hover:text-brand-green transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold text-gray-200">Join Our Newsletter</h4>
            <p className="text-gray-400 mt-2 text-sm">Get career tips and job alerts delivered to your inbox.</p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                type="email"
                name="email-address"
                id="email-address"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 text-gray-900 bg-white border border-transparent rounded-md focus:ring-2 focus:ring-brand-green focus:outline-none"
                placeholder="Enter your email"
              />
              <button
                type="submit"
                className="flex-shrink-0 px-4 py-2 text-white bg-brand-green rounded-md hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-green"
              >
                Subscribe
              </button>
            </form>
            {message && <p className="mt-2 text-sm text-gray-300">{message}</p>}
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Opportunityhub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;