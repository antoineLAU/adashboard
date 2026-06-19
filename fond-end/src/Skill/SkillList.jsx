import { BoutonSupprimer } from "../Bouton/Bouton"; // ← IMPORT MANQUANT AJOUTÉ

export default function SkillList({ skills, toggleCheck, supprimerSkill }) {
  if (skills.length === 0) return <p>Aucune compétence acquise</p>;

  return (
    <ul className="liste">
      {skills.map((skill) => (
        <li key={skill.id}>
          <input
            type="checkbox"
            checked={skill.checked}
            onChange={() => toggleCheck(skill.id)}
          />
          {skill.label}
          <BoutonSupprimer onDelete={() => supprimerSkill(skill.id)} />
        </li>
      ))}
    </ul>
  );
}
