import { useEffect, useState } from "react";
import ThemeCard from "../themes/ThemesCard";
import Popup from "../Popup/Popup";
import "./App.css";

function App() {
  const [themes, setThemes] = useState([]);
  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem("skills");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(true);
  const [openThemes, setOpenThemes] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [currentThemeId, setCurrentThemeId] = useState(null);

  const THEME_PALETTES = [
    { bg: "#fff7ed", accent: "#f97316", border: "#fed7aa", text: "#9a3412" },
    { bg: "#f0fdf4", accent: "#22c55e", border: "#bbf7d0", text: "#166534" },
    { bg: "#eff6ff", accent: "#3b82f6", border: "#bfdbfe", text: "#1e40af" },
    { bg: "#fdf4ff", accent: "#a855f7", border: "#e9d5ff", text: "#6b21a8" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:3000/themes");
        const data = await res.json();
        setThemes(data);
      } catch (error) {
        console.error("Erreur :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const toggleTheme = (id) => {
    setOpenThemes((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const ajouterSkill = (label) => {
    const newSkill = {
      id: crypto.randomUUID(),
      label,
      theme_id: currentThemeId,
      checked: false,
    };

    setSkills((prev) => [...prev, newSkill]);
    setShowPopup(false);
  };

  const supprimerSkill = (id) => {
    setSkills((prev) => prev.filter((skill) => skill.id !== id));
  };

  const toggleCheck = (id) => {
    setSkills((prev) =>
      prev.map((skill) =>
        skill.id === id ? { ...skill, checked: !skill.checked } : skill
      )
    );
  };

  const getProgress = (themeId) => {
    const themeSkills = skills.filter((s) => s.theme_id === themeId);
    if (themeSkills.length === 0) return 0;

    const checkedCount = themeSkills.filter((s) => s.checked).length;
    return Math.round((checkedCount / themeSkills.length) * 100);
  };

  return (
    <div className="container">
      <h1 className="titre">Adashboard</h1>

      {!loading &&
        themes.map((theme, index) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            palette={THEME_PALETTES[index % THEME_PALETTES.length]}
            skills={skills}
            openThemes={openThemes}
            toggleTheme={toggleTheme}
            toggleCheck={toggleCheck}
            supprimerSkill={supprimerSkill}
            getProgress={getProgress}
            openPopup={() => {
              setCurrentThemeId(theme.id);
              setShowPopup(true);
            }}
          />
        ))}

      {showPopup && (
        <Popup onClose={() => setShowPopup(false)} onSubmit={ajouterSkill} />
      )}
    </div>
  );
}

export default App;
