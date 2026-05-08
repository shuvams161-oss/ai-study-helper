export function loadData(key, defaultValue) {
  return JSON.parse(localStorage.getItem(key)) || defaultValue;
}

export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}