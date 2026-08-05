import React, { useState, useEffect, useRef } from "react";

const ARVRSimulationViewer = ({ simulationId, title, type = "3d-model" }) => {
  const [isXrSupported, setIsXrSupported] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    // Check if WebXR is supported in the current browser
    if ("xr" in navigator) {
      navigator.xr.isSessionSupported("immersive-vr").then((supported) => {
        setIsXrSupported(supported);
      });
    } else {
      setIsXrSupported(false);
    }
  }, []);

  const handleLaunchVR = async () => {
    if (!isXrSupported) {
      alert("WebXR is not supported on your current device or browser.");
      return;
    }

    try {
      setSessionActive(true);
      // Mock session launch
      // In a real implementation, you would initialize Three.js / Babylon.js here
      const session = await navigator.xr.requestSession("immersive-vr");

      session.addEventListener("end", () => {
        setSessionActive(false);
      });

      // Dummy rendering loop setup for demonstration
      console.log(`VR Session started for simulation: ${simulationId}`);
    } catch (err) {
      console.error("Failed to start VR session:", err);
      setSessionActive(false);
      alert(
        "Could not start the VR session. Please ensure your headset is connected."
      );
    }
  };

  const getSimulationPlaceholder = () => {
    switch (type) {
      case "molecular":
        return "🧪 Loading Molecular Structure...";
      case "physics":
        return "⚙️ Loading Physics Engine Simulation...";
      case "anatomy":
        return "🦴 Loading Anatomical Model...";
      default:
        return "🌐 Loading 3D Environment...";
    }
  };

  return (
    <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-700 overflow-hidden text-white w-full max-w-4xl mx-auto my-6">
      <div className="p-4 bg-gray-800 border-b border-gray-700 flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="text-blue-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          {title || "Interactive Lab Simulation"}
        </h3>
        {isXrSupported ? (
          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full border border-green-500/50">
            VR Ready
          </span>
        ) : (
          <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full border border-yellow-500/50">
            3D Canvas Mode Only
          </span>
        )}
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[400px] bg-black flex flex-col items-center justify-center cursor-crosshair"
      >
        {!sessionActive ? (
          <>
            <div className="animate-pulse text-gray-500 mb-4 text-sm font-mono">
              {getSimulationPlaceholder()}
            </div>

            <div className="flex gap-4">
              <button
                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2"
                onClick={() => console.log("Standard 3D view activated")}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Launch in Browser
              </button>

              <button
                className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  isXrSupported
                    ? "bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/30"
                    : "bg-gray-700 text-gray-400 cursor-not-allowed"
                }`}
                onClick={handleLaunchVR}
                disabled={!isXrSupported}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Enter VR Mode
              </button>
            </div>
          </>
        ) : (
          <div className="text-center">
            <h4 className="text-xl text-purple-400 mb-2 font-bold animate-pulse">
              VR Session Active
            </h4>
            <p className="text-gray-400 text-sm">Please put on your headset.</p>
            <button
              className="mt-6 px-4 py-2 bg-red-600/80 hover:bg-red-500 text-white rounded-md text-sm"
              onClick={() => setSessionActive(false)}
            >
              Exit VR
            </button>
          </div>
        )}
      </div>

      <div className="p-3 bg-gray-800 border-t border-gray-700 text-xs text-gray-400 flex justify-between">
        <span>Powered by WebXR</span>
        <span>Use mouse/touch to rotate in browser mode</span>
      </div>
    </div>
  );
};

export default ARVRSimulationViewer;
