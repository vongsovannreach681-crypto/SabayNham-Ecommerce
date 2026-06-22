import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import Dashboard from "./components/layouts/Dashboard.jsx";
import ManageProducts from "./page/ManageProducts.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/home",
    element: <Dashboard/>
  },
  {
    path:"/manage",
    element:<ManageProducts/>
  }
]);

// Using the direct createRoot import and wrapping in StrictMode for best practices
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
