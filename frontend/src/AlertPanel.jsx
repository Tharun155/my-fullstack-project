function AlertPanel({ emergencies, onStopEmergency }) {

  // No active emergencies
  if (!emergencies || emergencies.length === 0) {
    return (
      <div className="alert-panel safe-alert">

        <div className="alert-icon">
          🟢
        </div>

        <div>
          <h3>
            No Active Alerts
          </h3>

          <p>
            The campus is currently safe.
          </p>
        </div>

      </div>
    );
  }


  // Return icon based on emergency type
  const getEmergencyIcon = (type) => {

    switch (type) {

      case "Fire":
      case "FIRE":
        return "🔥";

      case "Gas Leak":
      case "GAS LEAK":
        return "💨";

      case "Electrical":
      case "ELECTRICAL":
        return "⚡";

      case "Flood":
      case "FLOOD":
        return "🌊";

      default:
        return "🚨";
    }
  };


  return (
    <div className="alerts-container">

      {emergencies.map((emergency) => (

        <div
          className="alert-panel active-alert"
          key={emergency.id}
        >

          {/* Alert Header */}

          <div className="alert-header">

            <div className="alert-icon">
              🚨
            </div>

            <div>

              <h2>
                EMERGENCY ALERT
              </h2>

              <span>
                ACTIVE
              </span>

            </div>

          </div>


          {/* Alert Details */}

          <div className="alert-details">

            <div className="alert-detail">

              <strong>
                Emergency Type
              </strong>

              <p>
                {getEmergencyIcon(emergency.type)}{" "}
                {emergency.type}
              </p>

            </div>


            <div className="alert-detail">

              <strong>
                Location
              </strong>

              <p>
                📍 {emergency.location}
              </p>

            </div>


            <div className="alert-detail">

              <strong>
                Severity
              </strong>

              <p className="alert-danger">
                🔴 {emergency.severity || "HIGH"}
              </p>

            </div>


            <div className="alert-detail">

              <strong>
                Status
              </strong>

              <p className="alert-danger">
                🔴 ACTIVE
              </p>

            </div>

          </div>


          {/* Safety Instruction */}

          <div className="alert-message">

            <strong>
              ⚠️ Safety Instruction
            </strong>

            <p>
              Avoid the affected area and follow
              the designated emergency evacuation
              route.
            </p>

          </div>


          {/* Stop Emergency */}

          <button
            className="stop-emergency-button"
            onClick={() =>
              onStopEmergency(emergency.id)
            }
          >
            🛑 STOP EMERGENCY
          </button>

        </div>

      ))}

    </div>
  );
}

export default AlertPanel;