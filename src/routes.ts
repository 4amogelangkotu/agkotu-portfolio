// src/routes.ts
import { createBrowserRouter } from "react-router-dom";
import React from "react";
import RootLayout from "./components/RootLayout"; // Import the new layout

// The homepage and 404 page ship in the main bundle; other pages load on demand
import App from "./App";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: React.createElement(RootLayout),
    // Shown on a first visit straight to a lazy page while its code loads
    hydrateFallbackElement: React.createElement("div", { className: "min-h-screen bg-black" }),
    children: [
      {
        index: true,
        element: React.createElement(App),
      },
      {
        path: "project/:id",
        lazy: () => import("./pages/ProjectPage").then((m) => ({ Component: m.default })),
      },
      {
        // Not linked anywhere; access is enforced by Supabase Auth and RLS
        path: "/admin",
        lazy: () => import("./pages/AdminPage").then((m) => ({ Component: m.default })),
      },
      {
        path: "/education",
        lazy: () => import("./pages/EducationPage").then((m) => ({ Component: m.default })),
      },
      {
        path: "*",
        element: React.createElement(NotFoundPage),
      },
    ],
  },
]);

export default router;
