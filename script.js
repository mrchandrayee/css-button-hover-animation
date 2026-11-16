// The button demonstrations are intentionally CSS-only.
// This small script adds keyboard-accessible click feedback without navigating away.
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("was-clicked");
    window.setTimeout(() => button.classList.remove("was-clicked"), 220);
  });
});
