import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { getNavLinks } from '../constants';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

interface HeaderProps {
    userRole: 'jobSeeker' | 'recruiter';
    setUserRole: (role: 'jobSeeker' | 'recruiter') => void;
}

const Header: React.FC<HeaderProps> = ({ userRole, setUserRole }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = getNavLinks(userRole);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
      isActive
        ? 'border-brand-green text-brand-green font-semibold'
        : 'border-transparent text-brand-dark hover:text-brand-green'
    }`;
    
  const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
      isActive
        ? 'bg-brand-green text-white'
        : 'text-brand-dark hover:bg-gray-100'
    }`;


  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold text-brand-dark">
              Opportunity<span className="text-brand-green">hub</span>
            </NavLink>
          </div>
          <div className="hidden md:flex items-center space-x-4">
              <NavLink
                to="/"
                className={navLinkClasses}
                end 
              >
                Home
              </NavLink>

              <div className="flex items-center bg-gray-100 rounded-full p-1">
                <button 
                  onClick={() => setUserRole('jobSeeker')}
                  className={`px-4 py-1 text-sm font-medium rounded-full transition-colors ${userRole === 'jobSeeker' ? 'bg-brand-green text-white shadow' : 'text-gray-600'}`}
                >
                  Job Seeker
                </button>
                <button
                  onClick={() => setUserRole('recruiter')}
                  className={`px-4 py-1 text-sm font-medium rounded-full transition-colors ${userRole === 'recruiter' ? 'bg-brand-green text-white shadow' : 'text-gray-600'}`}
                >
                  Recruiter
                </button>
              </div>
            <div className="ml-4 flex items-baseline space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={navLinkClasses}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-dark hover:bg-gray-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={mobileNavLinkClasses}
              end
            >
                Home
            </NavLink>
             <div className="flex items-center bg-gray-100 rounded-full p-1 my-3">
                <button 
                  onClick={() => { setUserRole('jobSeeker'); setIsOpen(false); }}
                  className={`w-1/2 px-4 py-1 text-sm font-medium rounded-full transition-colors ${userRole === 'jobSeeker' ? 'bg-brand-green text-white shadow' : 'text-gray-600'}`}
                >
                  Job Seeker
                </button>
                <button
                  onClick={() => { setUserRole('recruiter'); setIsOpen(false); }}
                  className={`w-1/2 px-4 py-1 text-sm font-medium rounded-full transition-colors ${userRole === 'recruiter' ? 'bg-brand-green text-white shadow' : 'text-gray-600'}`}
                >
                  Recruiter
                </button>
              </div>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={mobileNavLinkClasses}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;