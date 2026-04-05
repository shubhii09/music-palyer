(function () {
  const STORAGE_RECENT = "shubh_recent";

  const audio = document.getElementById("audioPlayer");
  const np = document.getElementById("now-playing");
  if (!audio || !np) return;

  const el = {
    art: document.getElementById("np-art"),
    title: document.getElementById("np-title"),
    artist: document.getElementById("np-artist"),
    playBtn: document.getElementById("np-play"),
    prevBtn: document.getElementById("np-prev"),
    nextBtn: document.getElementById("np-next"),
    seek: document.getElementById("np-seek"),
    current: document.getElementById("np-current"),
    duration: document.getElementById("np-duration"),
    bar: document.getElementById("np-bar"),
  };

  let queue = [];
  let index = -1;
  let seeking = false;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  function updateNowPlaying(song) {
    el.title.textContent = song.title || "—";
    el.artist.textContent = song.artist || "";
    el.art.src = song.image || "";
    el.art.alt = song.title || "";
    np.classList.add("is-visible");
    el.playBtn.setAttribute("aria-label", "Pause");
    el.playBtn.textContent = "❚❚";
  }

  function persistRecent(song) {
    const minimal = {
      title: song.title,
      artist: song.artist,
      image: song.image,
      audio: song.audio,
    };
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE_RECENT) || "[]");
    } catch {
      list = [];
    }
    list = list.filter((s) => s.audio !== minimal.audio);
    list.unshift(minimal);
    list = list.slice(0, 12);
    localStorage.setItem(STORAGE_RECENT, JSON.stringify(list));
    renderRecent(list);
  }

  function renderRecent(list) {
    const container = document.getElementById("recently");
    if (!container) return;
    container.innerHTML = "";
    if (!list.length) {
      container.innerHTML =
        '<p class="recent-empty">No recently played songs.</p>';
      return;
    }
    list.forEach((song) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "recent-song-card recent-song-card--btn";
        card.innerHTML = `
        <img src="${song.image}" alt="${song.title}" class="song-image">
        <div class="song-details">
          <p class="song-title">${song.title}</p>
          <p class="song-artist">${song.artist}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        MusicPlayer.playSong(song, list);
      });
      container.appendChild(card);
    });
  }

  function loadRecentFromStorage() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_RECENT) || "[]");
      renderRecent(Array.isArray(list) ? list : []);
    } catch {
      renderRecent([]);
    }
  }

  function applyVolumeFromSettings() {
    try {
      const s = JSON.parse(localStorage.getItem("settings") || "{}");
      let v = typeof s.volume === "number" ? s.volume : 80;
      if (!Number.isFinite(v)) v = 80;
      v = Math.max(0, Math.min(100, v));
      audio.volume = v / 100;
    } catch {
      audio.volume = 0.8;
    }
  }

  function playAt(i) {
    if (i < 0 || i >= queue.length) return;
    index = i;
    const song = queue[index];
    applyVolumeFromSettings();
    audio.src = song.audio;
    audio.play().catch(() => {});
    updateNowPlaying(song);
    persistRecent(song);
  }

  function syncPlayButton() {
    const paused = audio.paused;
    el.playBtn.textContent = paused ? "▶" : "❚❚";
    el.playBtn.setAttribute("aria-label", paused ? "Play" : "Pause");
  }

  function updateSeek() {
    if (seeking) return;
    const d = audio.duration;
    const t = audio.currentTime;
    if (Number.isFinite(d) && d > 0) {
      const pct = (t / d) * 100;
      el.seek.value = String((t / d) * 1000);
      el.duration.textContent = formatTime(d);
      el.bar.style.background = `linear-gradient(90deg, #c9a227 ${pct}%, rgba(255,255,255,0.12) ${pct}%)`;
    } else {
      el.seek.value = "0";
      el.duration.textContent = "0:00";
      el.bar.style.background = "rgba(255,255,255,0.12)";
    }
    el.current.textContent = formatTime(t);
  }

  el.playBtn.addEventListener("click", () => {
    if (!queue.length) return;
    if (audio.paused) {
      if (!audio.src) playAt(index >= 0 ? index : 0);
      else audio.play().catch(() => {});
    } else {
      audio.pause();
    }
    syncPlayButton();
  });

  el.prevBtn.addEventListener("click", () => {
    if (index > 0) playAt(index - 1);
  });

  el.nextBtn.addEventListener("click", () => {
    if (index < queue.length - 1) playAt(index + 1);
  });

  el.seek.addEventListener("input", () => {
    seeking = true;
    const d = audio.duration;
    if (Number.isFinite(d) && d > 0) {
      audio.currentTime = (parseFloat(el.seek.value) / 1000) * d;
    }
  });

  el.seek.addEventListener("change", () => {
    seeking = false;
    updateSeek();
  });

  audio.addEventListener("timeupdate", updateSeek);
  audio.addEventListener("loadedmetadata", updateSeek);
  audio.addEventListener("play", syncPlayButton);
  audio.addEventListener("pause", syncPlayButton);
  audio.addEventListener("ended", () => {
    if (index < queue.length - 1) playAt(index + 1);
    else syncPlayButton();
  });

  window.MusicPlayer = {
    playSong(song, playlist) {
      let list =
        playlist && playlist.length ? [...playlist] : [{ ...song }];
      let idx = list.findIndex((s) => s.audio === song.audio);
      if (idx < 0) {
        list = [song, ...list];
        idx = 0;
      }
      queue = list;
      index = idx;
      playAt(index);
    },
    getQueue() {
      return queue;
    },
    getAudio() {
      return audio;
    },
  };

  function applyMainTheme() {
    try {
      const s = JSON.parse(localStorage.getItem("settings") || "{}");
      document.body.classList.remove("theme-dark", "theme-light");
      if (s.theme === "light") document.body.classList.add("theme-light");
      else document.body.classList.add("theme-dark");
    } catch {
      document.body.classList.add("theme-dark");
    }
  }

  applyMainTheme();
  applyVolumeFromSettings();
  window.addEventListener("pageshow", () => {
    applyMainTheme();
    applyVolumeFromSettings();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "settings") {
      applyMainTheme();
      applyVolumeFromSettings();
    }
    if (e.key === "shubh_recent") loadRecentFromStorage();
  });

  loadRecentFromStorage();
  syncPlayButton();
})();
