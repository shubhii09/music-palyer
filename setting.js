document.addEventListener("DOMContentLoaded", () => {
  const themeSelect = document.getElementById("theme");
  const volumeInput = document.getElementById("volume");
  const volumeValue = document.getElementById("volume-value");
  const clearRecentBtn = document.getElementById("clear-recent");
  const form = document.getElementById("settings-form");
  const body = document.body;

  loadSettings();

  window.addEventListener("pageshow", () => {
    loadSettings();
  });

  function syncVolumeLabel() {
    if (volumeValue && volumeInput) {
      volumeValue.textContent = volumeInput.value;
    }
  }

  volumeInput.addEventListener("input", syncVolumeLabel);

  themeSelect.addEventListener("change", () => {
    applyTheme(themeSelect.value);
    saveSettings();
  });

  volumeInput.addEventListener("change", () => {
    saveSettings();
  });

  clearRecentBtn.addEventListener("click", () => {
    try {
      localStorage.removeItem("shubh_recent");
      clearRecentBtn.textContent = "✓ Cleared";
      setTimeout(() => {
        clearRecentBtn.textContent = "Clear recently played";
      }, 2000);
    } catch (e) {
      console.error(e);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveSettings();
    alert("Settings saved.");
  });

  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    body.classList.remove("light", "dark", "theme-light", "theme-dark");
    body.classList.add(t === "dark" ? "theme-dark" : "theme-light");
  }

  function clampVolume(n) {
    const v = Number(n);
    if (!Number.isFinite(v)) return 80;
    return Math.max(0, Math.min(100, Math.round(v)));
  }

  function saveSettings() {
    try {
      const settings = {
        theme: themeSelect.value,
        volume: clampVolume(volumeInput.value),
      };
      localStorage.setItem("settings", JSON.stringify(settings));
    } catch (error) {
      console.error("Error saving settings:", error);
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem("settings");
      if (!raw) {
        applyTheme(themeSelect.value);
        syncVolumeLabel();
        return;
      }
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        themeSelect.value = saved.theme === "dark" ? "dark" : "light";
        applyTheme(themeSelect.value);
        volumeInput.value = String(clampVolume(saved.volume));
        syncVolumeLabel();
      } else {
        applyTheme(themeSelect.value);
        syncVolumeLabel();
      }
    } catch (error) {
      console.error("Error loading settings:", error);
      applyTheme(themeSelect.value);
      syncVolumeLabel();
    }
  }
});
