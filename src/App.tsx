import "./App.css";

function App() {
  return (
    <div className="window">
      <img className="background" src="/images/dino.jpg" alt="Background" />

      <div className="content">
        {/* Top bar */}
        <div className="top-bar">
          <h1>Jurassic Park – Övervakning</h1>

          <button className="power-button">
            <img src="images/dino.jpg" alt="" />
            <span>Simulera strömavbrott</span>
          </button>
        </div>

        {/* Main grid */}
        <div className="main-grid">
          {/* Enclosures */}
          <div className="group-box">
            <h2>Inhägnader</h2>
            <ul className="list">
              <li>Hage 1</li>
            </ul>
          </div>

          {/* Dinosaurs */}
          <div className="group-box">
            <h2>Dinosaurier</h2>
            <ul className="list">
              <li>T-Rex</li>
            </ul>
          </div>

          {/* Info */}
          <div className="group-box">
            <h2>Information</h2>

            <div className="info-grid">
              <label>Namn:</label>
              <input readOnly value="Rex" />

              <label>Typ:</label>
              <input readOnly value="Tyrannosaurus" />

              <label>Vikt (kg):</label>
              <input readOnly value="8000" />

              <label>Hastighet (km/h):</label>
              <input readOnly value="40" />

              <label>Partner:</label>
              <input readOnly value="Ingen" />

              <label>Farlighetsnivå:</label>
              <input readOnly value="Extrem" />

              <label>Läte:</label>
              <textarea readOnly value="ROOOAAARR!" />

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
