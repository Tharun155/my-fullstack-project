function Analytics({ emergencies = [] }) {

  // ==========================================
  // STATISTICS
  // ==========================================

  const totalEmergencies = emergencies.length;

  const activeEmergencies = emergencies.filter(
    (emergency) =>
      emergency.status?.toUpperCase() === "ACTIVE"
  );

  const resolvedEmergencies = emergencies.filter(
    (emergency) =>
      emergency.status?.toUpperCase() === "RESOLVED"
  );

  // ==========================================
  // EMERGENCY TYPES
  // ==========================================

  const fireCount = emergencies.filter(
    (emergency) =>
      emergency.type?.toLowerCase() === "fire"
  ).length;

  const gasCount = emergencies.filter(
    (emergency) =>
      emergency.type?.toLowerCase() === "gas leak"
  ).length;

  const electricalCount = emergencies.filter(
    (emergency) =>
      emergency.type?.toLowerCase() === "electrical"
  ).length;

  const floodCount = emergencies.filter(
    (emergency) =>
      emergency.type?.toLowerCase() === "flood"
  ).length;

  // ==========================================
  // SEVERITY
  // ==========================================

  const highSeverity = emergencies.filter(
    (emergency) =>
      emergency.severity?.toUpperCase() === "HIGH"
  ).length;

  const mediumSeverity = emergencies.filter(
    (emergency) =>
      emergency.severity?.toUpperCase() === "MEDIUM"
  ).length;

  const lowSeverity = emergencies.filter(
    (emergency) =>
      emergency.severity?.toUpperCase() === "LOW"
  ).length;

  // ==========================================
  // CURRENT ACTIVE EMERGENCY
  // ==========================================

  const currentEmergency = activeEmergencies[0];

  // ==========================================
  // BAR WIDTH
  // ==========================================

  const getBarWidth = (count) => {
    if (totalEmergencies === 0) {
      return "0%";
    }

    return `${(count / totalEmergencies) * 100}%`;
  };

  // ==========================================
  // EMERGENCY ICON
  // ==========================================

  const getEmergencyIcon = (type) => {

    switch (type?.toLowerCase()) {

      case "fire":
        return "🔥";

      case "gas leak":
        return "💨";

      case "electrical":
        return "⚡";

      case "flood":
        return "🌊";

      default:
        return "🚨";
    }
  };

  return (

    <div className="analytics-panel">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="analytics-header">

        <h2>
          Emergency Analytics
        </h2>

        <p>
          Monitor emergency activity across the campus.
        </p>

      </div>


      {/* ======================================
          MAIN STATISTICS
      ====================================== */}

      <div className="analytics-grid">

        <div className="analytics-card">

          <span className="analytics-icon">
            🚨
          </span>

          <div>

            <h3>
              Total Emergencies
            </h3>

            <p className="analytics-number">
              {totalEmergencies}
            </p>

          </div>

        </div>


        <div className="analytics-card">

          <span className="analytics-icon">
            🔴
          </span>

          <div>

            <h3>
              Active Emergencies
            </h3>

            <p className="analytics-number">
              {activeEmergencies.length}
            </p>

          </div>

        </div>


        <div className="analytics-card">

          <span className="analytics-icon">
            🟢
          </span>

          <div>

            <h3>
              Resolved Emergencies
            </h3>

            <p className="analytics-number">
              {resolvedEmergencies.length}
            </p>

          </div>

        </div>


        <div className="analytics-card">

          <span className="analytics-icon">
            ⚠️
          </span>

          <div>

            <h3>
              High Severity
            </h3>

            <p className="analytics-number">
              {highSeverity}
            </p>

          </div>

        </div>

      </div>


      {/* ======================================
          CURRENT EMERGENCY STATUS
      ====================================== */}

      <div className="analytics-section">

        <h3>
          Current Emergency Status
        </h3>


        {currentEmergency ? (

          <div className="analytics-danger">

            <div className="analytics-status-icon">
              🚨
            </div>

            <div>

              <strong>
                Emergency in Progress
              </strong>

              <p>
                {currentEmergency.type} detected at{" "}
                {currentEmergency.location}.
              </p>

            </div>

          </div>

        ) : (

          <div className="analytics-safe">

            <div className="analytics-status-icon">
              🟢
            </div>

            <div>

              <strong>
                Campus is Safe
              </strong>

              <p>
                No active emergencies are currently reported.
              </p>

            </div>

          </div>

        )}

      </div>


      {/* ======================================
          EMERGENCY DISTRIBUTION
      ====================================== */}

      <div className="analytics-section">

        <h3>
          Emergency Distribution
        </h3>

        <div className="analytics-bars">

          <div className="bar-item">

            <div className="bar-label">
              <span>🔥 Fire</span>
              <span>{fireCount}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-active"
                style={{
                  width: getBarWidth(fireCount),
                }}
              />

            </div>

          </div>


          <div className="bar-item">

            <div className="bar-label">
              <span>💨 Gas Leak</span>
              <span>{gasCount}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-active"
                style={{
                  width: getBarWidth(gasCount),
                }}
              />

            </div>

          </div>


          <div className="bar-item">

            <div className="bar-label">
              <span>⚡ Electrical</span>
              <span>{electricalCount}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-active"
                style={{
                  width: getBarWidth(electricalCount),
                }}
              />

            </div>

          </div>


          <div className="bar-item">

            <div className="bar-label">
              <span>🌊 Flood</span>
              <span>{floodCount}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-active"
                style={{
                  width: getBarWidth(floodCount),
                }}
              />

            </div>

          </div>

        </div>

      </div>


      {/* ======================================
          SEVERITY ANALYSIS
      ====================================== */}

      <div className="analytics-section">

        <h3>
          Severity Analysis
        </h3>

        <div className="analytics-bars">

          <div className="bar-item">

            <div className="bar-label">
              <span>🔴 High</span>
              <span>{highSeverity}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-active"
                style={{
                  width: getBarWidth(highSeverity),
                }}
              />

            </div>

          </div>


          <div className="bar-item">

            <div className="bar-label">
              <span>🟠 Medium</span>
              <span>{mediumSeverity}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-medium"
                style={{
                  width: getBarWidth(mediumSeverity),
                }}
              />

            </div>

          </div>


          <div className="bar-item">

            <div className="bar-label">
              <span>🟢 Low</span>
              <span>{lowSeverity}</span>
            </div>

            <div className="bar-background">

              <div
                className="bar-safe"
                style={{
                  width: getBarWidth(lowSeverity),
                }}
              />

            </div>

          </div>

        </div>

      </div>


      {/* ======================================
          DATABASE SUMMARY
      ====================================== */}

      <div className="analytics-section">

        <h3>
          Database Summary
        </h3>

        <div className="analytics-grid">

          <div className="analytics-card">

            <span className="analytics-icon">
              📊
            </span>

            <div>

              <h3>
                Total Records
              </h3>

              <p className="analytics-number">
                {totalEmergencies}
              </p>

            </div>

          </div>


          <div className="analytics-card">

            <span className="analytics-icon">
              🔴
            </span>

            <div>

              <h3>
                Active Records
              </h3>

              <p className="analytics-number">
                {activeEmergencies.length}
              </p>

            </div>

          </div>


          <div className="analytics-card">

            <span className="analytics-icon">
              🟢
            </span>

            <div>

              <h3>
                Resolved Records
              </h3>

              <p className="analytics-number">
                {resolvedEmergencies.length}
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* ======================================
          EMERGENCY HISTORY
      ====================================== */}

      <div className="analytics-section">

        <div className="history-header">

          <div>

            <h3>
              Emergency History
            </h3>

            <p>
              Complete emergency records stored in MongoDB.
            </p>

          </div>

          <span className="history-count">
            {emergencies.length} Records
          </span>

        </div>


        {emergencies.length === 0 ? (

          <div className="history-empty">

            <span>
              📋
            </span>

            <strong>
              No Emergency History
            </strong>

            <p>
              Emergency records will appear here after
              an emergency is reported.
            </p>

          </div>

        ) : (

          <div className="history-table-container">

            <table className="history-table">

              <thead>

                <tr>

                  <th>#</th>

                  <th>Type</th>

                  <th>Location</th>

                  <th>Severity</th>

                  <th>Status</th>

                  <th>Description</th>

                  <th>ID</th>

                </tr>

              </thead>


              <tbody>

                {emergencies.map((emergency, index) => {

                  // Supports both id and MongoDB _id
                  const emergencyId =
                    emergency.id ||
                    emergency._id ||
                    "N/A";

                  const status =
                    emergency.status?.toUpperCase() ||
                    "RESOLVED";

                  const severity =
                    emergency.severity?.toUpperCase() ||
                    "HIGH";

                  return (

                    <tr
                      key={emergencyId}
                    >

                      {/* Number */}

                      <td>
                        {index + 1}
                      </td>


                      {/* TYPE */}

                      <td>

                        <span className="history-type">

                          {getEmergencyIcon(
                            emergency.type
                          )}

                          {" "}

                          {emergency.type?.toUpperCase() ||
                            "EMERGENCY"}

                        </span>

                      </td>


                      {/* LOCATION */}

                      <td>

                        <span className="history-location">

                          📍 {emergency.location ||
                            "Unknown Location"}

                        </span>

                      </td>


                      {/* SEVERITY */}

                      <td>

                        <span
                          className={`severity-badge ${
                            severity.toLowerCase()
                          }`}
                        >

                          {severity}

                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`history-status ${
                            status === "ACTIVE"
                              ? "status-active"
                              : "status-resolved"
                          }`}
                        >

                          {status === "ACTIVE"
                            ? "🔴 ACTIVE"
                            : "🟢 RESOLVED"}

                        </span>

                      </td>


                      {/* DESCRIPTION */}

                      <td>

                        {emergency.description ||
                          "No description"}

                      </td>


                      {/* ID */}

                      <td>

                        <span
                          className="emergency-id"
                          title={emergencyId}
                        >
                          {emergencyId}
                        </span>

                      </td>

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        )}

      </div>


      {/* ======================================
          FUTURE ANALYTICS
      ====================================== */}

      <div className="analytics-section">

        <h3>
          Future Analytics
        </h3>

        <p className="future-text">

          Detailed response time, crowd density,
          evacuation performance and emergency
          prediction will be added during the
          AI and real-time communication phases.

        </p>

      </div>

    </div>
  );
}

export default Analytics;