document.addEventListener("focusin", (e) => {
  if (e.target.tagName === "TEXTAREA") {
    console.log("Detected prompt typing:", e.target.value);
  }
});