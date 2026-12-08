import { useEffect, useState } from "react";
import Login from "./Login";
import CampusMap from "./CampusMap";
import EmergencyPanel from "./EmergencyPanel";
import AlertPanel from "./AlertPanel";
import Analytics from "./Analytics";
import "./App.css";

const API_URL = "http://localhost:8080/api/emergencies";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");

  const [emergencies, setEmergencies] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // LOAD EMERGENCIES FROM BACKEND
  // ==========================================

  const loadEmergencies = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to load emergencies");
      }

      const data = await response.json();

      setEmergencies(data);
    } catch (error) {
      console.error("Error loading emergencies:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD DATA WHEN APP STARTS
  // ==========================================

  useEffect(() => {
    loadEmergencies();
  }, []);

  // ==========================================
  // ADD NEW EMERGENCY
  // ==========================================

  const addEmergency = async (emergencyData) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(emergencyData),
      });

      if (!response.ok) {
        throw new Error("Failed to create emergency");
      }

      const newEmergency = await response.json();

      setEmergencies((previous) => [
        ...previous,
        newEmergency,
      ]);

      console.log("Emergency created:", newEmergency);
    } catch (error) {
      console.error("Error creating emergency:", error);

      throw error;
    }
  };

  // ==========================================
  // STOP / RESOLVE EMERGENCY
  // ==========================================

  const stopEmergency = async (id) => {
    try {
      const emergency = emergencies.find(
        (item) => item.id === id
      );

      if (!emergency) {
        console.error("Emergency not found:", id);
        return;
      }

      const updatedEmergency = {
        ...emergency,
        status: "RESOLVED",
      };

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(updatedEmergency),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to update emergency"
        );
      }

      const result = await response.json();

      setEmergencies((previous) =>
        previous.map((item) =>
          item.id === id ? result : item
        )
      );

      console.log("Emergency resolved:", result);
    } catch (error) {
      console.error(
        "Error stopping emergency:",
        error
      );

      alert("Failed to stop emergency.");
    }
  };

  // ==========================================
  // ACTIVE EMERGENCIES
  // ==========================================

  const activeEmergencies = emergencies.filter(
    (emergency) =>
      emergency.status === "ACTIVE"
  );

  // ==========================================
  // DASHBOARD / PAGES
  // ==========================================

  const renderPage = () => {

    // ========================================
    // DASHBOARD
    // ========================================

    if (activePage === "dashboard") {
      return (
        <>
          <h1>
            Emergency Dashboard
          </h1>

          <p className="subtitle">
            Monitor campus safety and emergency
            situations.
          </p>

          {/* Statistics */}

          <div className="stats-grid">

            <div className="stat-card">
              <h3>
                Active Emergencies
              </h3>

              <p className="stat-number">
                {activeEmergencies.length}
              </p>

              <span
                className={
                  activeEmergencies.length > 0
                    ? "status-danger"
                    : "status-safe"
                }
              >
                {activeEmergencies.length > 0
                  ? "Emergency active"
                  : "All clear"}
              </span>
            </div>


            <div className="stat-card">
              <h3>
                People Safe
              </h3>

              <p className="stat-number">
                250
              </p>

              <span className="status-safe">
                Normal
              </span>
            </div>


            <div className="stat-card">
              <h3>
                Alerts Sent
              </h3>

              <p className="stat-number">
                {emergencies.length}
              </p>

              <span className="status-safe">
                Total alerts
              </span>
            </div>

          </div>


          {/* Campus Status */}

          <div className="campus-status">

            <h2>
              Campus Status
            </h2>

            <div className="status-box">

              <div
                className={
                  activeEmergencies.length > 0
                    ? "status-indicator danger-indicator"
                    : "status-indicator"
                }
              >
              </div>

              <div>

                <h3>
                  {activeEmergencies.length > 0
                    ? "Emergency in Progress"
                    : "Campus is Safe"}
                </h3>

                <p>
                  {activeEmergencies.length > 0
                    ? `${activeEmergencies.length} active emergency alert(s) on campus.`
                    : "No emergencies have been reported."}
                </p>

              </div>

            </div>

          </div>


          {/* Emergency Simulation */}

          <EmergencyPanel
            onEmergencyCreated={addEmergency}
          />

        </>
      );
    }


    // ========================================
    // CAMPUS MAP
    // ========================================

    if (activePage === "map") {
      return (
        <CampusMap
          emergencies={activeEmergencies}
        />
      );
    }


    // ========================================
    // ALERTS
    // ========================================

    if (activePage === "alerts") {
      return (
        <>
          <h1>
            Emergency Alerts
          </h1>

          <p className="subtitle">
            Monitor active campus emergency
            alerts.
          </p>

          <AlertPanel
            emergencies={activeEmergencies}
            onStopEmergency={stopEmergency}
          />
        </>
      );
    }


    // ========================================
    // ANALYTICS
    // ========================================

    if (activePage === "analytics") {
      return (
        <Analytics
          emergencies={emergencies}
        />
      );
    }


    // ========================================
    // SETTINGS
    // ========================================

    if (activePage === "settings") {
      return (
        <>
          <h1>
            Settings
          </h1>

          <p className="subtitle">
            Manage EmergencyCampus settings.
          </p>

          <div className="settings-card">

            <h2>
              System Settings
            </h2>


            <div className="setting-row">

              <div>

                <strong>
                  Emergency Monitoring
                </strong>

                <p>
                  Monitor campus emergency
                  situations.
                </p>

              </div>

              <span className="setting-status">
                Enabled
              </span>

            </div>


            <div className="setting-row">

              <div>

                <strong>
                  Real-time Alerts
                </strong>

                <p>
                  Display emergency alerts
                  on the dashboard.
                </p>

              </div>

              <span className="setting-status">
                Enabled
              </span>

            </div>


            <div className="setting-row">

              <div>

                <strong>
                  Campus Map
                </strong>

                <p>
                  Interactive campus
                  emergency map.
                </p>

              </div>

              <span className="setting-status">
                Enabled
              </span>

            </div>

          </div>
        </>
      );
    }

    return null;
  };


  // ==========================================
  // LOGIN
  // ==========================================

  if (!isLoggedIn) {
    return (
      <Login
        onLogin={(loggedInUser) => {
          console.log(
            "User logged in:",
            loggedInUser
          );

          setUser(loggedInUser);
          setIsLoggedIn(true);
        }}
      />
    );
  }


  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="dashboard">

      {/* TOP BAR */}

      <header className="topbar">

        <div className="logo">
          EmergencyCampus
        </div>

        <div className="admin-section">

          <span>
            {user?.name || "Admin"}
          </span>

          <button
            className="logout-button"
            onClick={() => {
              setUser(null);
              setIsLoggedIn(false);
              setActivePage("dashboard");
            }}
          >
            Logout
          </button>

        </div>

      </header>


      {/* DASHBOARD BODY */}

      <div className="dashboard-body">

        {/* SIDEBAR */}

        <aside className="sidebar">

          <nav>

            <button
              className={`nav-item ${
                activePage === "dashboard"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActivePage("dashboard")
              }
            >
              📊 Dashboard
            </button>


            <button
              className={`nav-item ${
                activePage === "map"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActivePage("map")
              }
            >
              🗺️ Campus Map
            </button>


            <button
              className={`nav-item ${
                activePage === "alerts"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActivePage("alerts")
              }
            >
              🚨 Alerts
            </button>


            <button
              className={`nav-item ${
                activePage === "analytics"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActivePage("analytics")
              }
            >
              📈 Analytics
            </button>


            <button
              className={`nav-item ${
                activePage === "settings"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActivePage("settings")
              }
            >
              ⚙️ Settings
            </button>

          </nav>

        </aside>


        {/* MAIN CONTENT */}

        <main className="main-content">

          {loading ? (
            <h2>
              Loading emergency data...
            </h2>
          ) : (
            renderPage()
          )}

        </main>

      </div>

    </div>
  );
}

export default App;