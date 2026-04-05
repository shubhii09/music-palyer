const newMusic = [
  { title: "KISSIK", artist: "Lothika & Sublahshini", image: "assets/img3.jpg", audio: "assets/kissik.mp3" },
  { title: "turdi turr", artist: "Manglesh Dangwal", image: "assets/img2.jpg", audio: "assets/turdi tur.mp3" },
  { title: "Aashiqui Aa Gayi", artist: "Arijit Singh", image: "assets/img1.jpg", audio: "assets/aashiqui aa gyi (4).mp3" },
  { title: "nazar na lago (pahadi)", artist: "Inder arya", image: "assets/nazar.jpg", audio: "assets/nazar na lago.mp3" },
  { title: "amplifier", artist: "imran khan", image: "assets/amplifier.jpg", audio: "assets/01 Amplifier (Imran Khan) (2).mp3" },
  { title: "Mera dandi kathiyon ka muluk", artist: "Narender singh Negi", image: "assets/mera.jpg", audio: "assets/mera dandi kathiyon ka muluk.mp3" },
];

const librarySongs = [
  { title: "Kissik", artist: "Lothika & Sublahshini", image: "assets/img3.jpg", audio: "assets/Kissik.mp3" },
  { title: "Aashiqui Aa Gayi", artist: "Arijit Singh", image: "assets/img1.jpg", audio: "assets/aashiqui aa gyi (4).mp3" },
  { title: "Turdi Turr", artist: "Manglesh Dangwal", image: "assets/img2.jpg", audio: "assets/turdi tur.mp3" },
  { title: "Ni nach le", artist: "Imran Khan", image: "assets/ni nach le.jpg", audio: "assets/ni nach le.mp3" },
  { title: "Kabhi Jo Badal Barse", artist: "Arijit Singh", image: "assets/kabhi jo badal barse.jpg", audio: "assets/kabhi jo badal barse.mp3" },
  { title: "Millionaire", artist: "Yo Yo Honey Singh", image: "assets/millionaire.jpg", audio: "assets/Millionaire.mp3" },
  { title: "Gora Gora Rang", artist: "Imran Khan", image: "assets/gora gora rang.webp", audio: "assets/gora gora rang.mp3" },
  { title: "Kinna Chir", artist: "The PropheC", image: "assets/kinna chir.jpg", audio: "assets/Kina Chir - The PropheC (1).mp3" },
  { title: "nazar na lago (pahadi)", artist: "Inder arya", image: "assets/nazar.jpg", audio: "assets/nazar na lago.mp3" },
  { title: "amplifier", artist: "imran khan", image: "assets/amplifier.jpg", audio: "assets/01 Amplifier (Imran Khan) (2).mp3" },
  { title: "jo bhi kasme ", artist: "Udit narayan n alka ", image: "assets/jo bhi  kasme.webp", audio: "assets/03. Jo Bhi Kasmein (1).mp3" },
  { title: "Uska hi bna... ", artist: "arjit singh  ", image: "assets/uska hi bna.jpg", audio: "assets/04 Uska Hi Banana (2).mp3" },
  { title: "Mera dandi kathiyon ka muluk", artist: "Narender singh Negi", image: "assets/mera.jpg", audio: "assets/mera dandi kathiyon ka muluk.mp3" },
];

function displayMusicCards(musicArray) {
  const musicCardsContainer = document.getElementById("music-cards");
  if (!musicCardsContainer) return;
  musicCardsContainer.innerHTML = "";
  musicArray.forEach((music) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "music-card music-card--btn";
    card.innerHTML = `
      <img src="${music.image}" alt="${music.title}">
      <h3>${music.title}</h3>
      <p>${music.artist}</p>
      <span class="card-play-hint">Play</span>
    `;
    card.addEventListener("click", () => {
      if (window.MusicPlayer) MusicPlayer.playSong(music, musicArray);
    });
    musicCardsContainer.appendChild(card);
  });
}

function loadInitialMusic() {
  displayMusicCards(newMusic.slice(0, 6));
}

function showLibrary() {
  const home = document.getElementById("home-section");
  const lib = document.getElementById("library-section");
  if (home) home.style.display = "none";
  if (lib) {
    lib.classList.remove("library-section--hidden");
    lib.style.display = "block";
  }
  loadLibrarySongs();
}

function showHome() {
  const home = document.getElementById("home-section");
  const lib = document.getElementById("library-section");
  if (home) home.style.display = "block";
  if (lib) {
    lib.style.display = "none";
    lib.classList.add("library-section--hidden");
  }
}

const homeMenu = document.getElementById("home-menu");
if (homeMenu) {
  homeMenu.addEventListener("click", (e) => {
    e.preventDefault();
    showHome();
    document.getElementById("home-section")?.scrollIntoView({ behavior: "smooth" });
  });
}

const libraryMenu = document.getElementById("library-menu");
if (libraryMenu) {
  libraryMenu.addEventListener("click", (e) => {
    e.preventDefault();
    showLibrary();
    document.getElementById("library-section")?.scrollIntoView({ behavior: "smooth" });
  });
}

function loadLibrarySongs() {
  const libraryCardsContainer = document.getElementById("library-cards");
  if (!libraryCardsContainer) return;
  libraryCardsContainer.innerHTML = "";
  librarySongs.forEach((song) => {
    const songCard = document.createElement("button");
    songCard.type = "button";
    songCard.classList.add("song-card", "song-card--btn");
    songCard.innerHTML = `
      <img src="${song.image}" alt="${song.title}">
      <div class="song-info">
        <h3>${song.title}</h3>
        <p>${song.artist}</p>
        <span class="card-play-hint">Play</span>
      </div>
    `;
    songCard.addEventListener("click", () => {
      if (window.MusicPlayer) MusicPlayer.playSong(song, librarySongs);
    });
    libraryCardsContainer.appendChild(songCard);
  });
}

loadInitialMusic();

function searchSongs(query) {
  const q = query.toLowerCase();
  return librarySongs.filter(
    (song) =>
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q)
  );
}

const searchBar = document.getElementById("searchBar");
const searchWrap = document.querySelector(".search-bar");
if (searchBar && searchWrap) {
  const searchResults = document.createElement("div");
  searchResults.id = "searchResults";
  searchResults.className = "search-results";
  searchWrap.appendChild(searchResults);

  searchBar.addEventListener("input", () => {
    const query = searchBar.value.trim();
    searchResults.innerHTML = "";
    if (!query) {
      searchResults.classList.remove("is-open");
      return;
    }
    const results = searchSongs(query);
    searchResults.classList.add("is-open");
    if (results.length > 0) {
      results.forEach((song) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "search-result-item";
        row.innerHTML = `
          <p class="search-result-item__title">${song.title}</p>
          <p class="search-result-item__artist">${song.artist}</p>
        `;
        row.addEventListener("click", () => {
          if (window.MusicPlayer) MusicPlayer.playSong(song, results);
          searchBar.value = "";
          searchResults.innerHTML = "";
          searchResults.classList.remove("is-open");
        });
        searchResults.appendChild(row);
      });
    } else {
      searchResults.textContent = "No results found.";
    }
  });

  document.addEventListener("click", (e) => {
    if (!searchWrap.contains(e.target)) {
      searchResults.classList.remove("is-open");
    }
  });
}
