(() => {
  const preference = "lh-christmas-skin";
  const stylesheet = document.getElementById("lh-christmas-styles");
  let enabled = false;
  try {
    enabled = localStorage.getItem(preference) === "on";
  } catch {
    // The skin stays off by default when browser storage is unavailable.
  }

  function apply() {
    stylesheet.media = enabled ? "all" : "not all";
    const toggle = document.getElementById("christmasSkinToggle");
    if (toggle) toggle.checked = enabled;
  }

  apply();
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("christmasSkinToggle");
    if (!toggle) return;
    toggle.checked = enabled;
    toggle.addEventListener("change", () => {
      enabled = toggle.checked;
      try {
        localStorage.setItem(preference, enabled ? "on" : "off");
      } catch {
        // The toggle still works for this page when browser storage is unavailable.
      }
      apply();
    });
  });

  window.addEventListener("storage", event => {
    if (event.key !== preference && event.key !== null) return;
    enabled = event.newValue === "on";
    apply();
  });
})();
