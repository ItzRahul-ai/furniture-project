import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Compoonents/Login";
import OtpPage from "./Pages/Otp/OtpPage";
import HomePage from "./Pages/Home/HomePage";
import PortfolioPage from "./Pages/Portfolio/PortfolioPage";
import ServicesPage from "./Pages/Services/ServicesPage";
import PhilosophyPage from "./Pages/Philosophy/PhilosophyPage";
import JournalPage from "./Pages/Journal/JournalPage";
import ProjectsPage from "./Pages/Dashboard/ProjectsPage";
import BookingsPage from "./Pages/Dashboard/BookingsPage";

// Simple auth check
const isLoggedIn = () => localStorage.getItem("isAuthenticated") === "true";

// If logged in, block access to login page
function PublicRoute({ children }) {
  return isLoggedIn() ? <Navigate to="/home" replace /> : children;
}

// If not logged in, redirect to login
function PrivateRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/home" element={<PrivateRoute><HomePage /></PrivateRoute>} />
        <Route path="/portfolio" element={<PrivateRoute><PortfolioPage /></PrivateRoute>} />
        <Route path="/services" element={<PrivateRoute><ServicesPage /></PrivateRoute>} />
        <Route path="/philosophy" element={<PrivateRoute><PhilosophyPage /></PrivateRoute>} />
        <Route path="/journal" element={<PrivateRoute><JournalPage /></PrivateRoute>} />
        <Route path="/dashboard/projects" element={<PrivateRoute><ProjectsPage /></PrivateRoute>} />
        <Route path="/dashboard/bookings" element={<PrivateRoute><BookingsPage /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
