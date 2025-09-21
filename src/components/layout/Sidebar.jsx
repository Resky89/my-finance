import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: "fas fa-chart-line" },
    { path: "/transactions", label: "Transaksi", icon: "fas fa-exchange-alt" },
    { path: "/users", label: "Pengguna", icon: "fas fa-users" },
    { path: "/settings", label: "Pengaturan", icon: "fas fa-cog" },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Mobile menu toggle button - visible only on small screens */}
      <button 
        onClick={toggleMobileMenu}
        className="md:hidden fixed top-4 left-4 z-30 p-2 rounded-md bg-primary-color text-white focus:outline-none"
        aria-label="Toggle menu"
      >
        <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      {/* Sidebar - responsive with different styles for mobile and desktop */}
      <div 
        className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-900 text-gray-800 dark:text-white flex flex-col shadow-lg z-20 transition-all duration-300 
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} 
          w-[250px] md:w-[250px]`}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary-color to-secondary-color bg-clip-text text-transparent">My Finance</h2>
          <button 
            onClick={toggleMobileMenu}
            className="md:hidden text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <nav className="flex-1 py-2 overflow-y-auto">
          <ul>
            {menuItems.map((item, index) => (
              <li key={index} className="mb-1 px-3">
                <NavLink
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-color dark:hover:text-white transition-all duration-300 ${
                      isActive ? "bg-primary-color/10 dark:bg-blue-700 text-primary-color dark:text-white shadow-md" : ""
                    }`
                  }
                >
                  <i className={`${item.icon} mr-3 text-lg`}></i>
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-3 border-t border-gray-700 dark:border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center px-3 py-2 text-red-500 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-300 transition-all duration-300 rounded-lg"
          >
            <i className="fas fa-sign-out-alt mr-3 text-lg"></i>
            <span className="font-medium">Logout</span>
          </button>
          <p className="text-xs text-gray-400 mt-3 text-center">© 2023 My Finance</p>
        </div>
      </div>

      {/* Overlay for mobile - closes menu when clicking outside */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={toggleMobileMenu}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
