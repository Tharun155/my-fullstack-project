import { useEffect, useState } from "react";

function CampusMap({ emergency }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [activeEmergencies, setActiveEmergencies] = useState([]);

  const locations = [
    {
      id: "academic",
      name: "Main Academic Block",
      type: "Academic Building",
      description: "Main classrooms and academic facilities.",
      className: "academic",
    },
    {
      id: "cse",
      name: "CSE Block",
      type: "Department Block",
      description: "Computer Science and Engineering department.",
      className: "cse",
    },
    {
      id: "lab",
      name: "Computer Laboratories",
      type: "Laboratory",
      description: "Computer laboratories and practical facilities.",
      className: "lab",
    },
    {
      id: "library",
      name: "Central Library",
      type: "Library",
      description: "Central library and learning resources.",
      className: "library",
    },
    {
      id: "canteen",
      name: "Canteen",
      type: "Food Facility",
      description: "Student dining and food facility.",
      className: "canteen",
    },
    {
      id: "ground",
      name: "College Ground",
      type: "Open Area",
      description: "Large open area used for sports and events.",
      className: "ground",
    },
    {
      id: "medical",
      name: "First Aid / Medical",
      type: "Emergency Facility",
      description: "First aid and emergency medical assistance.",
      className: "medical",
    },
    {
      id: "parking",
      name: "Parking Area",
      type: "Parking",
      description: "Vehicle parking area.",
      className: "parking",
    },
    {
      id: "assembly",
      name: "Emergency Assembly Point",
      type: "Safety Zone",
      description: "Designated location for emergency evacuation.",
      className: "assembly",
    },
    {
      id: "gate",
      name: "Main Gate",
      type: "Entrance / Exit",
      description: "Main entrance and emergency exit route.",
      className: "gate",
    },
  ];

  // =========================================
  // LOAD EMERGENCIES FROM BACKEND
  // AND AUTO-REFRESH EVERY 5 SECONDS
  // =========================================

  useEffect(() => {
    const loadEmergencies = () => {
      fetch("http://localhost:8080/api/emergencies")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch emergencies");
          }

          return response.json();
        })
        .then((data) => {
          const active = data.filter(
            (item) => item.status === "ACTIVE"
          );

          setActiveEmergencies(active);
        })
        .catch((error) => {
          console.error(
            "Error loading emergencies:",
            error
          );
        });
    };

    // Load immediately
    loadEmergencies();

    // Automatically check backend every 5 seconds
    const interval = setInterval(
      loadEmergencies,
      5000
    );

    // Stop polling when leaving the page
    return () => {
      clearInterval(interval);
    };
  }, [emergency]);

  // =========================================
  // GET EMERGENCIES FOR A LOCATION
  // =========================================

  const getLocationEmergencies = (locationName) => {
    return activeEmergencies.filter(
      (item) => item.location === locationName
    );
  };

  const isLocationInDanger = (locationName) => {
    return getLocationEmergencies(locationName).length > 0;
  };

  // =========================================
  // EMERGENCY ICON
  // =========================================

  const getEmergencyIcon = (type) => {
    switch (type) {
      case "Fire":
      case "FIRE":
        return "🔥";

      case "Gas Leak":
      case "GAS":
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

  // =========================================
  // LOCATION CSS CLASS
  // =========================================

  const getLocationClass = (location) => {
    const dangerClass = isLocationInDanger(
      location.name
    )
      ? " emergency-location"
      : "";

    const selectedClass =
      selectedLocation?.id === location.id
        ? " selected"
        : "";

    return `map-location ${location.className}${dangerClass}${selectedClass}`;
  };

  // =========================================
  // EMERGENCY LABELS
  // =========================================

  const renderEmergencyLabels = (locationName) => {
    const emergencies =
      getLocationEmergencies(locationName);

    if (emergencies.length === 0) {
      return null;
    }

    return (
      <div className="emergency-label-container">
        {emergencies.map((item) => (
          <span
            className="emergency-label"
            key={item.id}
          >
            {getEmergencyIcon(item.type)}{" "}
            {item.type}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="campus-map-page">

      {/* =================================
          HEADER
      ================================= */}

      <div className="map-header">

        <h1>
          RMK Engineering College Campus Map
        </h1>

        <p>
          Click a campus location to view its details.
        </p>

        {/* Emergency Banner */}

        {activeEmergencies.length > 0 && (
          <div className="map-emergency-banner">

            🚨{" "}

            <strong>
              {activeEmergencies.length} Active Emergency
              {activeEmergencies.length > 1
                ? "ies"
                : "y"}
            </strong>

            {" "}currently reported on campus.

          </div>
        )}

      </div>


      {/* =================================
          CAMPUS MAP
      ================================= */}

      <div className="campus-map">

        {/* MAIN ACADEMIC BLOCK */}

        <button
          className={getLocationClass(locations[0])}
          onClick={() =>
            setSelectedLocation(locations[0])
          }
        >

          {renderEmergencyLabels(
            "Main Academic Block"
          )}

          <strong>
            Main Academic Block
          </strong>

          <span>
            Classrooms
          </span>

        </button>


        {/* CSE BLOCK */}

        <button
          className={getLocationClass(locations[1])}
          onClick={() =>
            setSelectedLocation(locations[1])
          }
        >

          {renderEmergencyLabels(
            "CSE Block"
          )}

          <strong>
            CSE Block
          </strong>

          <span>
            Computer Science
          </span>

        </button>


        {/* COMPUTER LABORATORIES */}

        <button
          className={getLocationClass(locations[2])}
          onClick={() =>
            setSelectedLocation(locations[2])
          }
        >

          {renderEmergencyLabels(
            "Computer Laboratories"
          )}

          <strong>
            Computer Labs
          </strong>

          <span>
            Laboratories
          </span>

        </button>


        {/* CENTRAL LIBRARY */}

        <button
          className={getLocationClass(locations[3])}
          onClick={() =>
            setSelectedLocation(locations[3])
          }
        >

          {renderEmergencyLabels(
            "Central Library"
          )}

          <strong>
            Central Library
          </strong>

          <span>
            Learning Center
          </span>

        </button>


        {/* CANTEEN */}

        <button
          className={getLocationClass(locations[4])}
          onClick={() =>
            setSelectedLocation(locations[4])
          }
        >

          {renderEmergencyLabels(
            "Canteen"
          )}

          <strong>
            Canteen
          </strong>

          <span>
            Food Facility
          </span>

        </button>


        {/* COLLEGE GROUND */}

        <button
          className={getLocationClass(locations[5])}
          onClick={() =>
            setSelectedLocation(locations[5])
          }
        >

          {renderEmergencyLabels(
            "College Ground"
          )}

          <strong>
            College Ground
          </strong>

          <span>
            Open Area
          </span>

        </button>


        {/* FIRST AID */}

        <button
          className={getLocationClass(locations[6])}
          onClick={() =>
            setSelectedLocation(locations[6])
          }
        >

          {renderEmergencyLabels(
            "First Aid / Medical"
          )}

          <strong>
            First Aid
          </strong>

          <span>
            Medical
          </span>

        </button>


        {/* PARKING */}

        <button
          className={getLocationClass(locations[7])}
          onClick={() =>
            setSelectedLocation(locations[7])
          }
        >

          {renderEmergencyLabels(
            "Parking Area"
          )}

          <strong>
            Parking
          </strong>

          <span>
            Vehicle Area
          </span>

        </button>


        {/* ASSEMBLY POINT */}

        <button
          className={getLocationClass(locations[8])}
          onClick={() =>
            setSelectedLocation(locations[8])
          }
        >

          {renderEmergencyLabels(
            "Emergency Assembly Point"
          )}

          <span className="assembly-icon">
            🟢
          </span>

          <strong>
            Assembly Point
          </strong>

        </button>


        {/* MAIN GATE */}

        <button
          className={getLocationClass(locations[9])}
          onClick={() =>
            setSelectedLocation(locations[9])
          }
        >

          {renderEmergencyLabels(
            "Main Gate"
          )}

          <span className="gate-icon">
            🚪
          </span>

          <strong>
            Main Gate
          </strong>

        </button>

      </div>


      {/* =================================
          LOCATION INFORMATION
      ================================= */}

      {selectedLocation && (

        <div className="location-info">

          <div>

            <h2>
              {selectedLocation.name}
            </h2>

            <p>
              <strong>
                Type:
              </strong>{" "}
              {selectedLocation.type}
            </p>


            <p>

              <strong>
                Status:
              </strong>{" "}

              {isLocationInDanger(
                selectedLocation.name
              ) ? (

                <span className="danger-status">

                  🚨{" "}

                  {getLocationEmergencies(
                    selectedLocation.name
                  ).map((item) => (
                    <span key={item.id}>
                      {item.type} ACTIVE{" "}
                    </span>
                  ))}

                </span>

              ) : (

                <span className="safe-status">
                  🟢 Safe
                </span>

              )}

            </p>


            {isLocationInDanger(
              selectedLocation.name
            ) ? (

              <div>

                <p>
                  ⚠️ Active emergencies at this
                  location:
                </p>

                {getLocationEmergencies(
                  selectedLocation.name
                ).map((item) => (

                  <p key={item.id}>

                    <strong>
                      {getEmergencyIcon(item.type)}{" "}
                      {item.type}
                    </strong>

                    <br />

                    Severity: {item.severity}

                    <br />

                    Status: {item.status}

                  </p>

                ))}

              </div>

            ) : (

              <p>
                {selectedLocation.description}
              </p>

            )}

          </div>


          <button
            className="close-location"
            onClick={() =>
              setSelectedLocation(null)
            }
          >
            Close
          </button>

        </div>

      )}

    </div>
  );
}

export default CampusMap;