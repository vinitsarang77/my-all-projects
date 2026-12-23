// Replace these with your actual project URLs
const PROJECT_LINKS = {
    "project-1": "https://snapclass-landing-page-sable.vercel.app/",
    "project-2": "https://ai-chatbot-doc-analyzer.onrender.com/",
};

// Set to false to open in the same tab instead of a new tab
const OPEN_IN_NEW_TAB = true;

function openProject(cardId) {
  const url = PROJECT_LINKS[cardId];
  if (!url) return;

  if (OPEN_IN_NEW_TAB) {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = url;
  }
}

Object.keys(PROJECT_LINKS).forEach((cardId) => {
  const card = document.getElementById(cardId);
  if (!card) return;

  // Open project on click or keyboard Enter/Space
  card.addEventListener("click", () => openProject(cardId));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(cardId);
    }
  });

  // Mouse-tracking spotlight glow inside each card
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--y", `${event.clientY - rect.top}px`);
  });
});