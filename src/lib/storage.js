// Le stockage du navigateur peut être bloqué : on ne plante jamais pour une préférence.
export const read = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};
export const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* préférence non gardée */ }
};
