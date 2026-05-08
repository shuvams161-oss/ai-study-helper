import "./dashboard.js";
import "./quiz.js";

window.showSection = function(sectionId) {

  document
    .querySelectorAll("main section")
    .forEach(sec => {
      sec.classList.add("hidden");
    });

  document
    .getElementById(sectionId)
    .classList.remove("hidden");
};