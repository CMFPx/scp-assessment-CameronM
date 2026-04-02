import './App.css';
import { useState } from 'react';

import scp002img from './800px-SCP002.jpg';
import scp004img from './SCP004_door.jpg';
import scp005img from './SCP-005.jpg';

const scpData = [
  {
    id: "SCP-002",
    objectClass: "Euclid",
    image: scp002img,
    excerpt: "A tumorous, fleshy growth roughly 60m³ in volume. Contains a fully furnished apartment interior of biological origin. Seven personnel have disappeared inside.",
    containment: "Must remain connected to power at all times. Minimum two personnel required within 20 meters. No personnel below Level 3 permitted.",
    description: "SCP-002 resembles a tumorous, fleshy growth. An iron valve hatch leads to an interior resembling a low-rent apartment. All furniture appears sculpted from bone, woven hair, and other biological human substances. To date, seven personnel have disappeared inside the object."
  },
  {
    id: "SCP-003",
    objectClass: "Euclid",
    image: null,
    excerpt: "Two related components: a chitin-based structure resembling a circuit board, and a stone tablet covered in glowing runes. Predates known circuit boards by thousands of years.",
    containment: "Must be kept above 35°C at all times. No living organisms of Category IV or higher may contact SCP-003. SCP-003-1 must not be removed from SCP-003-2.",
    description: "SCP-003 consists of SCP-003-1 (a biological circuit board-like object made of chitin, hair and nails) and SCP-003-2 (a stone tablet with unknown glowing runes). When temperature drops below 35°C, SCP-003-1 begins exponential mass growth and forms a 15-metre ophiuroid shape."
  },
  {
    id: "SCP-004",
    objectClass: "Euclid",
    image: scp004img,
    excerpt: "An old wooden barn door and 12 rusted keys. Ten keys tear subjects apart across multiple dimensions. Two keys open an impossibly large interior space.",
    containment: "Keys must not leave the testing area. No components may be taken through SCP-004-1. Unauthorized removal of keys is grounds for immediate termination.",
    description: "SCP-004 consists of an old barn door (SCP-004-1) and twelve rusted steel keys (SCP-004-2 through SCP-004-13). Using the wrong key causes subjects to be torn apart and scattered across locations worldwide. SCP-004-7 opens a room of impossible size. SCP-004-12 returns subjects catatonic and suicidal."
  },
  {
    id: "SCP-005",
    objectClass: "Safe",
    image: scp005img,
    excerpt: "An ornate 1920s key capable of opening any mechanical or digital lock. Tentatively classified as sentient based on contextual awareness tests.",
    containment: "Removal from containment requires Level 4 approval. Must not be used for personal use. Removal from the compound results in immediate termination.",
    description: "SCP-005 resembles an ornate key from the 1920s. It can open any lock — mechanical or digital. In tests, it failed to open a lock approximately 50% of the time when the volunteer did not recognise the device as a lock, suggesting the key may be sentient."
  },
  {
    id: "SCP-006",
    objectClass: "Safe",
    image: null,
    excerpt: "A small spring 60km west of Astrakhan. Its water dramatically heals, regenerates, and strengthens the human immune system. Contact results in termination of personnel.",
    containment: "Personnel must wear Class VI BNC suits. Any contact with the water results in confinement and termination by incineration. Extraction requires three O5-level approvals.",
    description: "SCP-006 is a small spring whose water, chemically identical to mineral water, produces extraordinary health effects: DNA regeneration, accelerated cellular repair, and massively enhanced immune response. Personnel who make contact are terminated — not for their safety, but to prevent knowledge of its effects from spreading."
  }
];

function App() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = scpData.filter(s =>
    filter === "All" || s.objectClass === filter
  );

  return (
    <div>
      <header>
        <h1>SCP FOUNDATION</h1>
        <p>Secure. Contain. Protect.</p>
      </header>

      <div className="layout">

        {/* Left sidebar filters */}
        <div className="sidebar">
          <h3>Filter</h3>
          {["All", "Safe", "Euclid"].map(f => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Card grid */}
        <div className="card-grid">
          {filtered.map(scp => (
            <div key={scp.id} className="card" onClick={() => setSelected(scp)}>
              {scp.image
                ? <img src={scp.image} alt={scp.id} />
                : <div className="card-no-img">[Image Classified]</div>
              }
              <div className="card-body">
                <h2>{scp.id}</h2>
                <div className={`badge ${scp.objectClass}`}>{scp.objectClass}</div>
                <p>{scp.excerpt}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {selected && (
        <div className="modal-bg" onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <div className="modal">
            {selected.image && <img src={selected.image} alt={selected.id} />}
            <div className="modal-content">
              <h2>{selected.id}</h2>
              <div className={`badge ${selected.objectClass}`}>{selected.objectClass}</div>
              <h3>Special Containment Procedures</h3>
              <p>{selected.containment}</p>
              <h3>Description</h3>
              <p>{selected.description}</p>
            </div>
            <button className="close-btn" onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
