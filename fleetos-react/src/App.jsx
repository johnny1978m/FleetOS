import { BrowserRouter, Routes, Route } from "react-router-dom";

import { FleetProvider } from "./context/FleetContext";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/useAuth";
import Login from "./pages/Login/Login";
import Layout from "./components/Layout/Layout";

import Dashboard from "./pages/Dashboard/Dashboard";
import Vehicles from "./pages/Vehicles/Vehicles";
import VehicleDetails from "./pages/Vehicles/VehicleDetails";
import Service from "./pages/Service/Service";
import Documents from "./pages/Documents/Documents";
import Costs from "./pages/Costs/Costs";
import Drivers from "./pages/Drivers/Drivers";
import Incidents from "./pages/Incidents/Incidents";
import Alerts from "./pages/Alerts/Alerts";
import History from "./pages/History/History";
import Analytics from "./pages/Analytics/Analytics";
import Settings from "./pages/Settings/Settings";
import Team from "./pages/Team/Team";
import Activity from "./pages/Activity/Activity";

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
        </Layout>
      </FleetProvider>
      </AuthGate>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;