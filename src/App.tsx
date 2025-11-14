import { useEffect, useState } from "react";
import heroesData from "./SuperHeros.json";

type Hero = { id: number; name: string };

export default function App() {
  // Étape 1
  const nom = "Toto";

  // Étape 2
  const [count, setCount] = useState(0);

  // Étape 3
  useEffect(() => {
    document.title = `Compteur: ${count}`;
  }, [count]);

  // Étape 4
  const heroes = heroesData as Hero[];

  // Bonus
  const [q, setQ] = useState("");
  const filtered = heroes.filter(h =>
    h.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 16 }}>
      {/* Étape 1 */}
      <h1>Bonjour {nom}, je découvre React !</h1>

      {/* Étape 2 */}
      <p>Compteur : {count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: 8 }}>
        Réinitialiser
      </button>

      <hr />

      {/* Étape 4 */}
      <p>Il y a {heroes.length} super-héros dans la base.</p>

      {/* Bonus (optionnel) */}
      <input
        placeholder="Recherche"
        value={q}
        onChange={e => setQ(e.target.value)}
        style={{ margin: "8px 0", padding: 6 }}
      />

      {/* Étape 5 */}
      <ul>
        {(q ? filtered : heroes).map(h => (
          <li key={h.id}>{h.name}</li>
        ))}
      </ul>
    </div>
  );
}



