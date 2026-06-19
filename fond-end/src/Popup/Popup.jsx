import { useState } from "react";
import "./Popup.css";

export default function Popup({ onClose, onSubmit }) {
  const [value, setValue] = useState("");

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h3>Ajouter une compétence</h3>

        <input
          type="text"
          placeholder="Nom de la compétence"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <div className="buttons">
          <button onClick={() => onSubmit(value)}>Valider</button>
          <button onClick={onClose}>Annuler</button>
        </div>
      </div>
    </div>
  );
}
