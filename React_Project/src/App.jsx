import React, { Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { HomePage } from "./pages/Home.jsx";
import { TaskDetailsPage } from "./pages/TaskDetails.jsx";
import { AnalyticsPage } from "./pages/Analytics.jsx";
import { SettingsPage } from "./pages/Settings.jsx";
import { SettingsOverview } from "./pages/settings/Overview.jsx";
import { SettingsPreview } from "./pages/settings/Preview.jsx";
import { SettingsProfile } from "./pages/settings/Profile.jsx";
import { NotFoundPage } from "./pages/NotFound.jsx";
import Sidebar from "./components/sidebar/sidebar.jsx";


/**
 * App wires up React Router with nested + protected routes.
 * Suspense wraps the tree so lazy-loaded modules show a graceful fallback.
 */
export default function App() {
  return (

    <Suspense fallback={<div className="p-10 text-center text-slate-400">Booting TaskSphere…</div>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="tasks/:id" element={<TaskDetailsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />

          <Route path="settings" element={<SettingsPage />}>
            <Route index element={<SettingsOverview />} />
            <Route path="preview" element={<SettingsPreview />} />
            <Route element={<ProtectedRoute />}>
              <Route path="profile" element={<SettingsProfile />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense> 
    // <Sidebar/>
    
  );
}
