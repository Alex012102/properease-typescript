// src/pages/landing/LandingPage.tsx
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to Property Portal</h1>
      <p className="mb-8 text-lg text-gray-700">
        Manage your properties and tenants easily.
      </p>
      <div className="space-x-4">
        <button
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          onClick={() => navigate("/auth/signup")}
        >
          Sign Up
        </button>
        <button
          className="px-6 py-3 bg-gray-300 text-gray-900 rounded hover:bg-gray-400 transition"
          onClick={() => navigate("/auth/login")}
        >
          Log In
        </button>
      </div>
    </div>
  );
}
