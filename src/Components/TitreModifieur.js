import { useState, useEffect } from 'react';

function TitreModifieur() {
  const [titre, setTitre] = useState('');

  useEffect(() => {
    document.title = titre || 'Titre par défaut';
  }, [titre]);

  return (
    <div>
      <input
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        placeholder="Tape ton titre ici"
      />
    </div>
  );
}

export default TitreModifieur;