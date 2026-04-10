import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { AuthProvider } from "../store/AuthProvider";

export default function App() {
  return (
    // AuthProvider gives user + role context to all pages
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
