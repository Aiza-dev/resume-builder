import React, { useContext } from 'react';
import { ThemeContext } from '../App'; // We will define this context in App.jsx

const Navbar = ({ onLogout, user }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-pink-500 flex items-center gap-2">
              <i className="fa-solid fa-file-contract"></i> ProResume
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="hover:text-pink-500 transition">About</a>
            <a href="#" className="hover:text-pink-500 transition">Contact</a>
            
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              {theme === 'light' ? <i className="fa-solid fa-moon"></i> : <i className="fa-solid fa-sun"></i>}
            </button>
            
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm hidden lg:block">{user.email}</span>
                <button onClick={onLogout} className="text-sm text-red-500 hover:underline">Logout</button>
              </div>
            ) : (
              <span className="text-sm text-gray-500">Guest</span>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;