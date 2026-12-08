import { useState } from "react";

function EmergencyPanel({ onEmergencyCreated }) {
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [severity, setSeverity] = useState("HIGH");
  const [loading, setLoading] = useState(false);

  const startEmergency = async () => {
    if (!type || !location) {
      alert("Please select emergency type and location.");
      return;
    }

    const emergencyData = {
      type: type,
      location: location,
      description: `${type} reported at ${location}`,
      severity: severity,
      status: "ACTIVE",
    };

    try {
      setLoading(true);

      await onEmergencyCreated(emergencyData);

      // Clear form after successful creation
      setType("");
      setLocation("");
      setSeverity("HIGH");

      alert("Emergency created successfully!");

    } catch (error) {
      console.error(
        "Failed to create emergency:",
        error
      );

      alert(
        "Failed to create emergency. Please check the backend."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="emergency-panel">

      <h2>
        Emergency Simulation
      </h2>

      <p className="subtitle">
        Create a new campus emergency situation.
      </p>


      {/* =========================
          EMERGENCY TYPE
      ========================= */}

      <div className="emergency-field">

        <label>
          Emergency Type
        </label>

        <select
          value={type}
          onChange={(e) =>
            setType(e.target.value)
          }
          disabled={loading}
        >

          <option value="">
            Select Emergency
          </option>

          <option value="Fire">
            🔥 Fire
          </option>

          <option value="Gas Leak">
            💨 Gas Leak
          </option>

          <option value="Electrical">
            ⚡ Electrical
          </option>

          <option value="Flood">
            🌊 Flood
          </option>

          <option value="Other">
            🚨 Other Emergency
          </option>

        </select>

      </div>


      {/* =========================
          LOCATION
      ========================= */}

      <div className="emergency-field">

        <label>
          Location
        </label>

        <select
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          disabled={loading}
        >

          <option value="">
            Select Location
          </option>

          <option value="Main Academic Block">
            Main Academic Block
          </option>

          <option value="CSE Block">
            CSE Block
          </option>

          <option value="Computer Laboratories">
            Computer Laboratories
          </option>

          <option value="Central Library">
            Central Library
          </option>

          <option value="Canteen">
            Canteen
          </option>

          <option value="College Ground">
            College Ground
          </option>

          <option value="First Aid / Medical">
            First Aid / Medical
          </option>

          <option value="Parking Area">
            Parking Area
          </option>

          <option value="Emergency Assembly Point">
            Emergency Assembly Point
          </option>

          <option value="Main Gate">
            Main Gate
          </option>

        </select>

      </div>


      {/* =========================
          SEVERITY
      ========================= */}

      <div className="emergency-field">

        <label>
          Severity
        </label>

        <select
          value={severity}
          onChange={(e) =>
            setSeverity(e.target.value)
          }
          disabled={loading}
        >

          <option value="LOW">
            🟢 Low
          </option>

          <option value="MEDIUM">
            🟠 Medium
          </option>

          <option value="HIGH">
            🔴 High
          </option>

        </select>

      </div>


      {/* =========================
          START BUTTON
      ========================= */}

      <button
        className="start-emergency-button"
        onClick={startEmergency}
        disabled={loading}
      >

        {loading
          ? "Creating Emergency..."
          : "🚨 START EMERGENCY"}

      </button>

    </div>
  );
}

export default EmergencyPanel;