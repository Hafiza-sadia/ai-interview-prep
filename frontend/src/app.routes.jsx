import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./features/auth/pages/login"; 
import Register from "./features/auth/pages/register"; 
import Home from "./features/auth/pages/home"; 
import Profile from "./features/auth/pages/Profile";
import GenerateReport from "./features/interview/pages/GenerateReport";
import ReportDetail from "./features/interview/pages/ReportDetail";
import History from "./features/interview/pages/History";
import LandingPage from "./features/landing/LandingPage";
import ProtectedLayout from "./components/ProtectedLayout";
import { PublicRoute } from "./features/auth/protected"; 

export const router = createBrowserRouter([
  {
    // 🌐 Public Landing Page
    path: "/",
    element: <PublicRoute><LandingPage /></PublicRoute>
  },
  {
    // 🔓 Auth pages (Login / Register)
    element: <PublicRoute />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> }
    ]
  },
  {
    // 🔒 Protected dashboard pages
    element: <ProtectedLayout />,
    children: [
      { path: "/home", element: <Home /> },
      { path: "/generate", element: <GenerateReport /> },
      { path: "/report/:id", element: <ReportDetail /> },
      { path: "/history", element: <History /> },
      { path: "/profile", element: <Profile /> }
    ]
  },
  { 
    path: "*", 
    element: <Navigate to="/" replace /> 
  }
]);
