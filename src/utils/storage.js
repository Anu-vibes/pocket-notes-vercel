export const getData = () =>
  JSON.parse(localStorage.getItem("pocket_notes")) || {
    groups: [],
    notes: {}
  };

export const saveData = data =>
  localStorage.setItem("pocket_notes", JSON.stringify(data));
