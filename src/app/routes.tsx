import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import PortalLayout from "../layouts/PortalLayout";

import LandingPage from "../pages/landing/LandingPage";
import Login from "../pages/auth/Login";
import SignUp from "../pages/auth/SignUp";

import PortalHome from "../pages/portal/PortalHome";

import ProtectedRoute from "../components/ProtectedRoute";

// Example pages (optional deeper routes)
import Properties from "../pages/portal/landlord/Properties";
// import Rent from "../pages/portal/tenant/Rent";

export const router = createBrowserRouter([
  // Public (Landing)
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
    ],
  },

  {
    path: "/auth",
    children: [
      { path: "signup", element: <SignUp /> },
      { path: "login", element: <Login /> },
    ],
  },

  // Protected Portal
  {
    path: "/portal",
    element: (
      <ProtectedRoute>
        <PortalLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <PortalHome />, // decides landlord vs tenant
      },

      // Shared route structure (role decides access)
      {
        path: "properties",
        element: <Properties />,
      },
      //   {
      //     path: "rent",
      //     element: <Rent />,
      //   },
    ],
  },
]);
