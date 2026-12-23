(() => {
  "use strict";
  const toast = document.getElementById("toast");
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2100);
  }
  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      notify("Copied to clipboard.");
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      notify(copied ? "Copied to clipboard." : "Clipboard permission unavailable.");
    }
  }

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", () => copyText(button.dataset.copy));
  });
  document.getElementById("copy-all").addEventListener("click", () => {
    copyText([
      "git status",
      "git switch -c feature/update",
      "git add .",
      'git commit -m "Update page"',
      "git push -u origin feature/update"
    ].join("\n"));
  });

  const objectiveBoxes = [...document.querySelectorAll("[data-objective]")];
  const storageKey = "deploymate-module06-objectives";
  function updateProgress() {
    const complete = objectiveBoxes.filter((box) => box.checked).length;
    document.getElementById("progress-count").textContent = `${complete}/6`;
    document.getElementById("progress-fill").style.width = `${(complete / 6) * 100}%`;
    objectiveBoxes.forEach((box) => box.closest(".objective").classList.toggle("done", box.checked));
    try {
      localStorage.setItem(storageKey, JSON.stringify(objectiveBoxes.filter((box) => box.checked).map((box) => box.dataset.objective)));
    } catch { /* The tracker still works for the current page session. */ }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    objectiveBoxes.forEach((box) => { box.checked = saved.includes(box.dataset.objective); });
  } catch { /* Ignore malformed or unavailable browser storage. */ }
  objectiveBoxes.forEach((box) => box.addEventListener("change", updateProgress));
  document.getElementById("reset-progress").addEventListener("click", () => {
    objectiveBoxes.forEach((box) => { box.checked = false; });
    updateProgress();
    notify("Learning tracker reset.");
  });
  updateProgress();

  const themeKey = "deploymate-theme";
  const themeButton = document.getElementById("theme-toggle");
  try {
    if (localStorage.getItem(themeKey) === "dark") document.body.classList.add("dark");
  } catch { /* Theme toggle remains usable without storage. */ }
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    try { localStorage.setItem(themeKey, document.body.classList.contains("dark") ? "dark" : "light"); } catch {}
  });

  const links = [...document.querySelectorAll(".nav-link")];
  links.forEach((link) => link.addEventListener("click", () => {
    links.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  }));
})();
