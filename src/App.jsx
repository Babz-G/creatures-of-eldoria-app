import "./App.css";
import CreatureList from "./components/CreatureList";
import { useState } from "react";

function App() {
  const creaturesData = [
    {
      id: 1,
      name: "Glimmerwing Dragon",
      habitat: "Cloud Peaks",
      abilities: ["Fire Breath", "Flight", "Illusion Weaving"],
      description:
        "A majestic dragon known for its shimmering scales and deceptive illusions.",
    },
    {
      id: 2,
      name: "Whisperwood Dryad",
      habitat: "Ancient Forests",
      abilities: ["Nature's Embrace", "Camouflage", "Root Control"],
      description:
        "Guardians of old forests, capable of merging with trees and controlling plant life.",
    },
    {
      id: 3,
      name: "Deep-Sea Leviathan",
      habitat: "Abyssal Trenches",
      abilities: ["Crushing Pressure", "Bioluminescence", "Sonic Shriek"],
      description:
        "Giant creatures of the deep, adapted to extreme pressures and emitting blinding light.",
    },
  ];

  const [showCreatures, setShowCreatures] = useState(false);

  function handleClick() {
    setShowCreatures(true);
  }

  return (
    <div>
      {showCreatures ? (
        <div>
          <h1>Creatures of Eldoria</h1>
          <h2>Explore Creatures</h2>
          <CreatureList creatures={creaturesData} />
        </div>
      ) : (
        <button onClick={handleClick}>Click here to see the creatures!</button>
      )}
    </div>
  );
}

export default App;
