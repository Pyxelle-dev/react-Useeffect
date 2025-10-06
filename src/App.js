import { useState, useEffect } from 'react';
import TitreModifieur from './Components/TitreModifieur';
import ListePosts from './Components/ListePosts';

function App() {
  const [count, setCount] = useState(0);

  // useEffect s'exécute après chaque rendu
  useEffect(() => {
    console.log('useEffect sans dépendances : à chaque rendu');
  });

  useEffect(() => {
  console.log('useEffect avec tableau vide : une seule fois');
}, []);

  useEffect(() => {
  console.log(`Le compteur a changé : ${count}`);
}, [count]);

  useEffect(() => {
  document.title = 'Bienvenue !';
}, []);

  return (
    <div>
      <h1>Compteur : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>

      <hr />

      <TitreModifieur />

      <hr />
      
      <ListePosts />
    </div>
  );
}

export default App;
