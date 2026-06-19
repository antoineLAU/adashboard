import ProgressBar from "../ProgressBar/ProgressBar"; // ← IMPORT MANQUANT AJOUTÉ
import {BoutonAjouter, Bouton} from "../Bouton/Bouton"; // ← IMPORT MANQUANT AJOUTÉ
import SkillList from "../Skill/SkillList"; // ← IMPORT MANQUANT AJOUTÉ
import "./ThemesCard.css";

export default function ThemeCard({
  theme,
  palette,
  skills,
  openThemes,
  toggleTheme,
  toggleCheck,
  supprimerSkill,
  getProgress,
  openPopup,
}) {
  const themeSkills = skills.filter((s) => s.theme_id === theme.id);
  const isOpen = openThemes.includes(theme.id);

  return (
    <div
      className="Competence"
      style={{
        backgroundColor: palette.bg,
        border: `2px solid ${palette.border}`,
        color: palette.text,
      }}
    >
      <div className="themes">
        <h2>{theme.name}</h2>
        <ProgressBar value={getProgress(theme.id)} />
      </div>
      <Bouton onClick={() => toggleTheme(theme.id)} isOpen={isOpen} />
      {isOpen && (
      <SkillList
      skills={themeSkills}
      toggleCheck={toggleCheck}
      supprimerSkill={supprimerSkill}
      />)}    
      <BoutonAjouter onClick={openPopup} />
      
      
    </div>
  );
}
