import { useState } from "react";
import "./App.css";
import enclosuresJson from "./assets/dinosaur.json";
import type { Enclosure, Dinosaur } from "./Type";

function App() {
  // Todo: Lägga till värden via input fields
  // Byta ut json mot databas.

  const [enclosures, setEnclosures] = useState<Enclosure[]>(
    enclosuresJson as Enclosure[]
  );
  const [selectedDino, setSelectedDino] = useState<Dinosaur | null>(null);
  const [selectedEnclosure, setSelectedEnclosure] = useState<Enclosure | null>(
    null
  );

  function getDinosaurs(enclosures: Enclosure[]): Dinosaur[] {
    return enclosures.flatMap((enclosure) => enclosure.dinosaurs);
  }

  const dinosaurs: Dinosaur[] = selectedEnclosure
    ? selectedEnclosure.dinosaurs
    : getDinosaurs(enclosures);

  return (
    <div className="window">
      <img className="background" src="images/dino.jpg" alt="Background" />

      <div className="content">
        <div className="top-bar">
          <h1>Jurassic Park – Övervakning</h1>

          <button className="power-button">
            <img src="images/dino.jpg" alt="" />
            <span>Simulera strömavbrott</span>
          </button>
        </div>

        <section className="main-grid">
          <article className="group-box">
            <h2>Inhägnader</h2>
            <ul className="list">
              {enclosures.map((enclosure) => (
                <li
                  key={enclosure.id}
                  onClick={() => setSelectedEnclosure(enclosure)}
                >
                  {enclosure.name}
                </li>
              ))}
            </ul>
          </article>

          <article className="group-box">
            <h2
              className="h2-button"
              role="button"
              onClick={() => {
                setSelectedEnclosure(null);
                setSelectedDino(null);
                // getDinosaurs(enclosures);
              }}
            >
              Dinosaurier
            </h2>
            <ul className="list">
              {dinosaurs.map((dino) => (
                <li key={dino.id} onClick={() => setSelectedDino(dino)}>
                  {dino.name}
                </li>
              ))}
              <li></li>
            </ul>
          </article>

          <article className="group-box">
            <h2>Information</h2>

            <div className="info-grid">
              <label>Namn:</label>
              {/* ?? betyder att om selectDino är null eller undefined visas "" Readonly går ej att ändra av användaren */}
              <input value={selectedDino?.name ?? ""} readOnly />
              <label>Typ:</label>
              <input value={selectedDino?.type ?? ""} readOnly />
              <label>Vikt (kg):</label>
              <input value={selectedDino?.weight ?? ""} readOnly />
              <label>Hastighet (km/h):</label>
              <input value={selectedDino?.speed ?? ""} readOnly />
              <label>Partner:</label>
              <input />
              <label>Farlighetsnivå:</label>
              <input
                style={{
                  backgroundColor:
                    selectedDino?.danger === 2
                      ? "yellow"
                      : selectedDino?.danger === 3
                      ? "red"
                      : selectedDino?.danger === 1
                      ? "green"
                      : //fallback value if ie "else"
                        "white",
                  color: selectedDino?.danger === 2 ? "black" : "white",
                }}
                value={selectedDino?.danger ?? ""}
                readOnly
              />
              <label>Läte:</label>
              <input />
              <label>Fixa partner:</label>
              <button className="action purple">Skapa partnerskap</button>

              <label>Visa vilddjur:</label>
              <button className="action green">Visa vildjur</button>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

export default App;
