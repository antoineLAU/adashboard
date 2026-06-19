export function Bouton({ onClick, isOpen }) {
  return (
    <button className="Bouton" onClick={onClick}>
      {isOpen ? "Fermer" : "Ouvrir"}
    </button>
  );
}

export function BoutonSupprimer({ onDelete }) {
  return (
    <button className="BoutonSupprimer" onClick={onDelete}>
      Supprimer
    </button>
  );
}

export function BoutonAjouter({ onClick }) {
  return (
    <button className="BoutonAjouter" onClick={onClick}>
      Ajouter
    </button>
  );
}
