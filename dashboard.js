import { loadData, saveData } from "./storage.js";

export let xp = loadData("xp", 0);

export function calculateLevel() {
  return Math.floor(xp / 500) + 1;
}

export function addXP(amount) {
  xp += amount;

  saveData("xp", xp);

  updateDashboard();

  showReward(amount);
}

export function updateDashboard() {
  document.getElementById("xp").innerText = xp;
  document.getElementById("level").innerText =
    calculateLevel();

  document.getElementById("streak").innerText =
    loadData("streak", 0);
}

function showReward(amount) {
  alert(`⚡ +${amount} XP`);
}