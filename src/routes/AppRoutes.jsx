import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import { Layout } from "../App";

// Pages
import DashboardPage from "../pages/Dashboard/DashboardPage";
import TransactionsPage from "../pages/Transactions/TransactionsPage";
import CreateTransaction from "../pages/Transactions/CreateTransaction";
import EditTransaction from "../pages/Transactions/EditTransaction";
import TransactionDetail from "../pages/Transactions/TransactionDetail";
import BudgetsPage from "../pages/Budgets/BudgetsPage";
import ReportsPage from "../pages/Reports/ReportsPage";
import UsersPage from "../pages/Users/UsersPage";
import CreateUser from "../pages/Users/CreateUser";
import EditUser from "../pages/Users/EditUser";
import UserDetail from "../pages/Users/UserDetail";
import SettingsPage from "../pages/Settings/SettingsPage";
import LoginPage from "../pages/Login/LoginPage";

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <Routes>
        <Route path="/login" element={
          <Layout isAuthenticated={false}>
            <LoginPage />
          </Layout>
        } />
        
        <Route path="/" element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
        } />
        
        <Route path="dashboard" element={
          <ProtectedRoute>
            <Layout isAuthenticated={true}>
              <DashboardPage />
            </Layout>
          </ProtectedRoute>
        } />
      <Route path="transactions" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <TransactionsPage />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="transactions/create" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <CreateTransaction />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="transactions/:id" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <TransactionDetail />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="transactions/:id/edit" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <EditTransaction />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="budgets" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <BudgetsPage />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="reports" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <ReportsPage />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="users" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <UsersPage />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="users/create" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <CreateUser />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="users/:id" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <UserDetail />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="users/:id/edit" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <EditUser />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="settings" element={
        <ProtectedRoute>
          <Layout isAuthenticated={true}>
            <SettingsPage />
          </Layout>
        </ProtectedRoute>
      } />
      
      {/* Redirect to login if not authenticated */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
    </>
  );
};

export default AppRoutes;
