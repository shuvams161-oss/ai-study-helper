import { addXP } from "./dashboard.js";

let timer;
let seconds = 1500;

export function startFocusSession() {

  timer = setInterval(() => {

    seconds--;

    if (seconds <= 0) {

      clearInterval(timer);

      addXP(40);

      alert("🎉 Focus Session Complete!");
    }

  }, 1000);
}