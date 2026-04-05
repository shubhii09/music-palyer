const recommendedSongs = [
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

function shuffleCopy(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function displayRecommendedSongs() {
  const songsContainer = document.getElementById("songsContainer");
  if (!songsContainer) return;
  songsContainer.innerHTML = "";
  const picks = shuffleCopy(recommendedSongs).slice(0, 6);

  picks.forEach((song) => {
    const songCard = document.createElement("button");
    songCard.type = "button";
    songCard.className = "song-card song-card--btn";
    songCard.innerHTML = `
      <img src="${song.image}" alt="${song.title}" class="song-image">
      <div class="song-details">
        <p class="song-title">${song.title}</p>
        <p class="song-artist">${song.artist}</p>
        <span class="card-play-hint">Play</span>
      </div>
    `;
    songCard.addEventListener("click", () => {
      if (window.MusicPlayer) MusicPlayer.playSong(song, picks);
    });
    songsContainer.appendChild(songCard);
  });
}

displayRecommendedSongs();
