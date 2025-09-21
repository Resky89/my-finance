import React, { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContextValue";

export const ThemeProvider = ({ children }) => {
  // Cek apakah ada preferensi tema yang tersimpan di localStorage
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme;
    }
    // Jika tidak ada, gunakan preferensi sistem
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);

  // Fungsi untuk mengubah tema
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Simpan tema ke localStorage setiap kali berubah
  useEffect(() => {
    localStorage.setItem("theme", theme);
    
    // Tambahkan atau hapus class 'dark' dari element html
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
