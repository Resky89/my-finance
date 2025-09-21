import React, { useState } from "react";
import ThemeToggle from "../ui/ThemeToggle";

const Navbar = ({ title = "My Finance" }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="fixed top-0 right-0 left-0 lg:left-64 bg-white dark:bg-gray-800 shadow-lg px-4 sm:px-6 py-4 flex justify-between items-center h-16 z-10 transition-all duration-300">
      {/* Left side with title - hidden on mobile when search is open */}
      <div className={`${isSearchOpen ? 'hidden sm:block' : 'flex'} items-center`}>
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-gray-100 ml-10 lg:ml-0">{title}</h1>
      </div>

      {/* Right side with search, theme toggle, notifications and profile */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        {/* Search - Expandable on mobile */}
        <div className={`relative ${isSearchOpen ? 'w-full' : 'hidden sm:block'}`}>
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent transition-all duration-300 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          />
          <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"></i>
          {isSearchOpen && (
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 sm:hidden"
            >
              <i className="fas fa-times text-gray-400"></i>
            </button>
          )}
        </div>

        {/* Search toggle button - visible only on mobile */}
        {!isSearchOpen && (
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="sm:hidden p-2 text-gray-600 dark:text-gray-300"
          >
            <i className="fas fa-search"></i>
          </button>
        )}

        {/* Theme toggle - hidden on mobile when search is open */}
        <div className={`${isSearchOpen ? 'hidden sm:block' : 'block'}`}>
          <ThemeToggle />
        </div>

        {/* Notifications - hidden on mobile when search is open */}
        <div className={`relative ${isSearchOpen ? 'hidden sm:block' : 'block'}`}>
          <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-primary-color dark:hover:text-primary-color focus:outline-none transition-colors duration-300">
            <i className="fas fa-bell text-xl"></i>
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
          </button>
        </div>

        {/* Profile - hidden on small mobile screens or when search is open */}
        <div className={`flex items-center space-x-2 sm:space-x-3 ${isSearchOpen ? 'hidden sm:flex' : 'hidden sm:flex'}`}>
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-primary-color to-secondary-color flex items-center justify-center text-white shadow-md">
            <i className="fas fa-user"></i>
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden md:inline">Admin</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
