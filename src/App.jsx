import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./styles/globals.css";

// Komponen Layout dengan kondisi rendering berbeda
const Layout = ({ children, isAuthenticated }) => {
  if (!isAuthenticated) {
    return <main className="main-content-full">{children}</main>;
  }

  return (
    <div className="app-container bg-white dark:bg-gray-900">
      <Sidebar />
      <div className="content-container">
        <Navbar />
        <main className="main-content bg-white dark:bg-gray-900">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export { Layout };
export default App;
