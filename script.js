
const music = document.getElementById("music");
const lyricsBox = document.getElementById("lyrics");

const lyrics = [
    "So many people that I know, they just tryna touch ya",
    "Kiss up, and rub up, and feel up",
    "Kiss up, and rub up, and feel up on ya",
    "Give you some time to prove that I can trust you again",
    "I'm gonna kiss up, and rub up, and feel up",
    "Kiss up, and rub up, and feel up on ya",
    "All night long",
    "Love, all night long",
    "Sweet love, all night long",
    "Sweet love, all night long",
    "All I wanna, ain't no other",
    "We together, I remember",
    "Sweet love, all night long",
    "Our love was stronger than your pride",
    "Beyond your darkness, I'm your light, oh."
];

// Atur waktu kemunculan masing-masing baris.
// Nilai dalam detik, sesuaikan dengan audio.
const timings = [
    0, 18, 31, 45, 65,
    82, 103, 120, 137, 154,
    172, 190, 207, 235, 260
];

let currentLine = 0;
let currentText = "";
let typingIndex = 0;
let lastTime = -1;

function showLyrics() {

    const time = music.currentTime;

    // Cari baris aktif berdasarkan waktu audio
    let active = 0;

    for (let i = 0; i < timings.length; i++) {
        if (time >= timings[i]) {
            active = i;
        }
    }

    if (active !== currentLine || time < lastTime) {
        currentLine = active;
        typingIndex = 0;
        lyricsBox.innerHTML = "";
    }

    lastTime = time;

    // Kecepatan ketikan
    const speed = 8;

    const elapsed = time - timings[currentLine];
    typingIndex = Math.min(
        lyrics[currentLine].length,
        Math.floor(elapsed * speed)
    );

    lyricsBox.innerHTML = "";

    // Tampilkan beberapa baris sebelumnya
    const start = Math.max(0, currentLine - 5);

    for (let i = start; i <= currentLine; i++) {

        const text = i === currentLine
            ? lyrics[i].substring(0, typingIndex)
            : lyrics[i];

        const row = document.createElement("div");
        row.className = "line";

        row.innerHTML = `
            <span class="number">${i + 2}</span>
            <span class="quote">"</span>
            <span class="lyric"></span>
            <span class="quote">"</span>
        `;

        row.querySelector(".lyric").textContent = text;

        if (i === currentLine) {
            const cursor = document.createElement("span");
            cursor.className = "cursor";
            row.appendChild(cursor);
        }

        lyricsBox.appendChild(row);
    }
    
    requestAnimationFrame(showLyrics);
}

// Kontrol audio
document.getElementById("playBtn").onclick = () => {
    music.play();
    requestAnimationFrame(showLyrics);
};

document.getElementById("pauseBtn").onclick = () => {
    music.pause();
};

document.getElementById("restartBtn").onclick = () => {
    music.currentTime = 0;
    currentLine = 0;
    typingIndex = 0;
    lyricsBox.innerHTML = "";
    music.play();
    requestAnimationFrame(showLyrics);
};
