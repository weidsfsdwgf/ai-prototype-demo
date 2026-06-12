import { createBrowserRouter, Navigate } from "react-router-dom";
import { appConfig } from "./appConfig";
import { AccessPage } from "../pages/AccessPage";
import { AppShell } from "../layouts/AppShell";
import { HomePage } from "../pages/HomePage";

export const router = createBrowserRouter([
  { path: "/access", element: <AccessPage /> },
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to={appConfig.defaultRoute} replace /> },
      { path: "home", element: <HomePage /> },
      { path: "*", element: <Navigate to={appConfig.defaultRoute} replace /> },
    ],
  },
]);
