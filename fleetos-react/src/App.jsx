import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { FleetProvider } from "./context/FleetContext";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/useAuth";
import Login from "./pages/Login/Login";
import Layout from "./components/Layout/Layout";

const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Vehicles = lazy(() => import("./pages/Vehicles/Vehicles"));
const VehicleDetails = lazy(() => import("./pages/Vehicles/VehicleDetails"));
const Service = lazy(() => import("./pages/Service/Service"));
const Documents = lazy(() => import("./pages/Documents/Documents"));
const Costs = lazy(() => import("./pages/Costs/Costs"));
const Drivers = lazy(() => import("./pages/Drivers/Drivers"));
const Incidents = lazy(() => import("./pages/Incidents/Incidents"));
const Alerts = lazy(() => import("./pages/Alerts/Alerts"));
const History = lazy(() => import("./pages/History/History"));
const Analytics = lazy(() => import("./pages/Analytics/Analytics"));
const Settings = lazy(() => import("./pages/Settings/Settings"));
const Team = lazy(() => import("./pages/Team/Team"));
const Activity = lazy(() => import("./pages/Activity/Activity"));

function AuthGate({ children }) {
  const { user, loading, error, logout, resendVerification } = useAuth();

  if (loading) return <div className="auth-loading">Loading...</div>;
  if (!user) return <Login />;
  if (error) {
    return (
      <div className="auth-loading">
        {error}{" "}
        {error.includes("not verified") && (
          <button type="button" className="topbar-logout" onClick={() => resendVerification().then(() => window.alert("Verification email sent. Check your inbox and spam.")).catch(() => window.alert("Could not send it now. Try again in a few minutes."))}>Resend email</button>
        )}{" "}
        <button type="button" className="topbar-logout" onClick={logout}>Sign out</button>
      </div>
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <AuthGate>
      <FleetProvider>
        <Layout>
          <Suspense fallback={<div className="auth-loading">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/vehicles/:id" element={<VehicleDetails />} />
            <Route path="/service" element={<Service />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/costs" element={<Costs />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/history" element={<History />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/team" element={<Team />} />
            <Route path="/activity" element={<Activity />} />
          </Routes>
          </Suspense>
        </Layout>
      </FleetProvider>
      </AuthGate>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;