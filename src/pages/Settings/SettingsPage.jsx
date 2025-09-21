import React from "react";
import { useTheme } from "../../hooks/useTheme.js";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container mx-auto p-3 sm:p-4">
      <h1 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800 dark:text-gray-100">Pengaturan</h1>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-gray-700 dark:text-gray-200">Tema Aplikasi</h2>
        
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">Mode Gelap</span>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-5 sm:h-6 w-10 sm:w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
              theme === 'dark' ? 'bg-indigo-600' : 'bg-gray-200'
            }`}
          >
            <span
              className={`inline-block h-3 sm:h-4 w-3 sm:w-4 transform rounded-full bg-white transition-transform ${
                theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          Ubah tampilan aplikasi sesuai preferensi Anda. Mode gelap dapat mengurangi ketegangan mata saat bekerja di lingkungan dengan cahaya rendah.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;