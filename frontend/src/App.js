import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import GenerateEmail from "./pages/GenerateEmail";
import ImproveEmail from "./pages/ImproveEmail";
import ToneConverter from "./pages/ToneConverter";
import MeetingNotes from "./pages/MeetingNotes";
import Templates from "./pages/Templates";
import History from "./pages/History";
import AIAssistant from "./pages/AIAssistant";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Pages already render their own <DashboardLayout>, so routes just need auth protection.
const withLayout = (_title, Page) => (
  <ProtectedRoute>
    <Page />
  </ProtectedRoute>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar theme="light" />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={withLayout("Dashboard", Dashboard)} />
          <Route path="/generate-email" element={withLayout("Generate Email", GenerateEmail)} />
          <Route path="/improve-email" element={withLayout("Improve Email", ImproveEmail)} />
          <Route path="/tone-converter" element={withLayout("Tone Converter", ToneConverter)} />
          <Route path="/meeting-notes" element={withLayout("Meeting Notes", MeetingNotes)} />
          <Route path="/templates" element={withLayout("Templates", Templates)} />
          <Route path="/history" element={withLayout("History", History)} />
          <Route path="/ai-assistant" element={withLayout("AI Assistant", AIAssistant)} />
          <Route path="/profile" element={withLayout("Profile", Profile)} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
