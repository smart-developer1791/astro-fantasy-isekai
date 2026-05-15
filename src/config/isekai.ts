export const ISEKAI_CONFIG = {
  // Main background music - Using reliable endless stream from SomaFM Drone Zone (Perfect ambient!)
  mainTrack: {
    title: "Deep Space Ambient",
    url: "https://ice1.somafm.com/dronezone-128-mp3"
  },
  
  // Ambient overlay layers (runes) - Now powered by Procedural Web Audio Synthesis!
  ambientLayers: [
    {
      id: "campfire",
      icon: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.81.43 1.15.68 2.43.68 3.76 0 3.14-2.41 5.31-4.89 5.31z",
      label: "Fireplace",
      synthType: "fire"
    },
    {
      id: "forest_wind",
      icon: "M2.5 11h14.49c.83 0 1.51.68 1.51 1.51 0 .83-.68 1.51-1.51 1.51H16v2h.99c1.93 0 3.51-1.58 3.51-3.51S18.93 9 17 9H2.5v2zm0-6h11.5c1.93 0 3.51 1.58 3.51 3.51S15.93 12 14 12h-.99v-2H14c.83 0 1.51-.68 1.51-1.51 0-.83-.68-1.51-1.51-1.51H2.5V5zm0 12h7.5c1.38 0 2.5-1.12 2.5-2.5S11.38 12 10 12h-1v2h1c.28 0 .5.22.5.5s-.22.5-.5.5H2.5v2z",
      label: "Mystic Wind",
      synthType: "wind"
    },
    {
      id: "river",
      icon: "M12 20a6 6 0 0 1-6-6c0-4 6-10.75 6-10.75S18 10 18 14a6 6 0 0 1-6 6zm-1.46-9.15l-2.08 2.08A2.964 2.964 0 0 0 8 15a4.015 4.015 0 0 0 4 4 4.015 4.015 0 0 0 4-4c0-.79-.31-1.55-.86-2.12l-2.08-2.08-2.6-2.65z",
      label: "River Stream",
      synthType: "river"
    }
  ]
};
