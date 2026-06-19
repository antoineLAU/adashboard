-- Réinsérer les thèmes
INSERT INTO themes (name)
VALUES
  ('JavaScript'),
  ('React'),
  ('SQL'),
  ('Node.js');

-- Réinsérer les skills
INSERT INTO skills (label, done, theme_id)
SELECT , TRUE, id FROM themes WHERE name = 'JavaScript'
UNION ALL
SELECT , TRUE, id FROM themes WHERE name = 'React'
UNION ALL
SELECT, TRUE, id FROM themes WHERE name = 'SQL'
UNION ALL
SELECT , TRUE, id FROM themes WHERE name = 'Node.js';