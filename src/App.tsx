import { useState } from "react";
import "./App.css";
import enclosuresJson from "./assets/dinosaur.json";
import type { Enclosure, Dinosaur } from "./Classes";

function App() {
  const [enclosures, setEnclosures] = useState<Enclosure[]>(
    enclosuresJson as Enclosure[]
  );

  function getDinosaurs(enclosures: Enclosure[]): Dinosaur[] {
    return enclosures.flatMap((enclosure) => enclosure.dinosaurs);
  }

  const dinosaurs: Dinosaur[] = getDinosaurs(enclosures);

  return (
    <div className="window">
      <img className="background" src="/images/dino.jpg" alt="Background" />

      <div className="content">
        <div className="top-bar">
          <h1>Jurassic Park – Övervakning</h1>

          <button className="power-button">
            <img src="images/dino.jpg" alt="" />
            <span>Simulera strömavbrott</span>
          </button>
        </div>

        <div className="main-grid">
          <div className="group-box">
            <h2>Inhägnader</h2>
            <ul className="list">
              {enclosuresJson.map((enclosure) => (
                <li key={enclosure.id}>{enclosure.name} </li>
              ))}
            </ul>
          </div>

          <div className="group-box">
            <h2>Dinosaurier</h2>
            <ul className="list">
              {dinosaurs.map((dino) => (
                <li key={dino.id}>{dino.name}</li>
              ))}
              <li></li>
            </ul>
          </div>

          <div className="group-box">
            <h2>Information</h2>

            <div className="info-grid">
              <label>Namn:</label>
              <input />

              <label>Typ:</label>
              <input />
              <label>Vikt (kg):</label>
              <input />
              <label>Hastighet (km/h):</label>
              <input />
              <label>Partner:</label>
              <input />
              <label>Farlighetsnivå:</label>
              <input />
              <label>Läte:</label>
              <input />
              <label>Fixa partner:</label>
              <button className="action purple">Skapa partnerskap</button>

              <label>Visa vilddjur:</label>
              <button className="action green">Visa vildjur</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
