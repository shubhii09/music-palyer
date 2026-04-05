import { songs } from "./songs.js";  // Import the songs list

// Store the recently played songs in an array
const recentlyPlayed = [];
const maxRecentlyPlayed = 10;

// Function to render all songs in the music player
function renderSongs() {
    const songContainer = document.getElementById("songsContainer");
    songContainer.innerHTML = "";  // Clear previous content

    songs.forEach((song) => {
        const songElement = document.createElement("div");
        songElement.className = "song-card";
        songElement.innerHTML = `
            <img src="${song.image}" alt="${song.title}" class="song-image">
            <div class="song-details">
                <p class="song-title">${song.title}</p>
                <p class="song-artist">${song.artist}</p>
                <button class="play-button">Play</button>
            </div>
        `;
        songContainer.appendChild(songElement);

        // Add event listener to the play button
        const playButton = songElement.querySelector(".play-button");
        playButton.addEventListener("click", () => {
            playSong(song);
        });
    });
}

// Function to update the Recently Played Section
function updateRecentlyPlayed(song) {
    // Remove the song if it already exists in the list
    const existingSongIndex = recentlyPlayed.findIndex((s) => s.audio === song.audio);
    if (existingSongIndex !== -1) {
        recentlyPlayed.splice(existingSongIndex, 1);  // Remove duplicate song
    }

    // Add the song to the beginning of the list
    recentlyPlayed.unshift(song);

    // Ensure the list doesn't exceed the maximum limit
    if (recentlyPlayed.length > maxRecentlyPlayed) {
        recentlyPlayed.pop();  // Remove the last song if it exceeds the limit
    }

    renderRecentlyPlayed();  // Re-render the Recently Played section
}

// Function to render the Recently Played section
function renderRecentlyPlayed() {
    const recentlyContainer = document.getElementById("recently");
    recentlyContainer.innerHTML = "";  // Clear previous content

    if (recentlyPlayed.length === 0) {
        recentlyContainer.innerHTML = `<p style="text-align: center; color: #666;">No recently played songs.</p>`;
        return;
    }

    recentlyPlayed.forEach((song) => {
        const songElement = document.createElement("div");
        songElement.className = "recent-song-card";  // Added class for styling
        songElement.innerHTML = `
            <img src="${song.image}" alt="${song.title}" class="song-image">
            <div class="song-details">
                <p class="song-title">${song.title}</p>
                <p class="song-artist">${song.artist}</p>
                <audio controls>
                    <source src="${song.audio}" type="audio/mpeg">
                    Your browser does not support the audio element.
                </audio>
            </div>
        `;
        recentlyContainer.appendChild(songElement);
    });
}

// Function to handle playing a song
function playSong(song) {
    console.log(`Playing ${song.title}`);
    updateRecentlyPlayed(song);  // Add the song to recently played
}

// Call renderSongs to display the songs in the player
renderSongs();