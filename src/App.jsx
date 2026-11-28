import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';
import { RegistrationsProvider } from './context/RegistrationsContext';

import AdminLayout from './components/layout/AdminLayout';
import LoginPage from './pages/LoginPage';
import ChapterNominationsPage from './pages/ChapterNominationsPage';
import IndividualDelegatesPage from './pages/IndividualDelegatesPage';
import ContactEnquiriesPage from './pages/ContactEnquiriesPage';

// Protected Route Wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAdminAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AdminAuthProvider>
      <RegistrationsProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Auth Route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Admin Routes: Chapter Nominations, Individual Delegates & Contact Enquiries */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/chapter-nominations" replace />} />
              <Route path="chapter-nominations" element={<ChapterNominationsPage />} />
              <Route path="individual-delegates" element={<IndividualDelegatesPage />} />
              <Route path="enquiries" element={<ContactEnquiriesPage />} />
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/chapter-nominations" replace />} />
          </Routes>
        </BrowserRouter>
      </RegistrationsProvider>
    </AdminAuthProvider>
  );
}
