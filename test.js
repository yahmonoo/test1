
const trendingSongs = [
    { id: 0, title: "Positions", artist: "Ariana_Grande", duration: "2:57", audioUrl: "music/1.m4a"},
    { id: 1, title: "Into You", artist: "Ariana_Grande", duration: "4:32", audioUrl: "music/2.m4a" },
    { id: 2, title: "Midnight Stroll HipHop", artist: "Lofi Hour", duration: "5:44", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { id: 3, title: "Summer Breeze", artist: "Simon Curtis", duration: "5:02", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { id: 4, title: "Stuck with U", artist: "Justin  biber,Ariana_Grande", duration: "4:00", audioUrl:"music/Stuck_with_U.m4a" }
];

let currentSongIndex = 0;
let isPlaying = false;

const audio = document.getElementById('main-audio');
const container = document.getElementById('trending-songs-container');
const playerBar = document.getElementById('player-bar');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');
const masterPlayBtn = document.getElementById('master-play-btn');
const volumeSlider = document.getElementById('volume-slider');

let search = document.getElementById("search");
let songs = document.querySelectorAll("#songList");

/*search.addEventListener("keyup", function () {

    let value = search.value.toLowerCase();

    songs.forEach(function(song) {

        let text = song.textContent.toLowerCase();

        if(text.includes(value)) {
            song.style.display = "block";
        } else {
            song.style.display = "none";
        }

    });

});*/

search.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        let value = search.value;

        window.open(
          "https://www.youtube.com/results?search_query=" + value
        );

    }

});

// သီချင်းစာရင်းကို Dashboard ပေါ်ဆွဲတင်ခြင်း
function loadSongs() {
    container.innerHTML = "";
    trendingSongs.forEach((song, index) => {
        const songRow = document.createElement('div');
        songRow.className = `song-row song-${index}`;
        songRow.innerHTML = `
            <div class="song-rank">${index + 1}</div>
            <div class="song-title">${song.title}</div>
            <div class="song-artist">${song.artist}</div>
            <div class="song-duration">${song.duration}</div>
        `;
        
        // သီချင်းတစ်ပုဒ်ချင်းစီကို နှိပ်ခဲ့လျှင်
        songRow.addEventListener('click', () => {
            playSong(index);
        });
        container.appendChild(songRow);
    });
}

// သီချင်းတကယ်ဖွင့်သည့် Function
function playSong(index) {
    currentSongIndex = index;
    const song = trendingSongs[index];
    
    audio.src = song.audioUrl;
    currentTitle.innerText = song.title;
    currentArtist.innerText = song.artist;
    
    playerBar.style.display = "flex"; // Hide ဖြစ်နေတဲ့ Player bar ကို ပြပေးခြင်း
    
    // Active Row Highlighting Effect
    document.querySelectorAll('.song-row').forEach(row => row.classList.remove('playing'));
    document.querySelector(`.song-${index}`).classList.add('playing');

    audio.play();
    isPlaying = true;
    masterPlayBtn.innerText = "⏸";} // Play ပုံစံမှ Pause ပုံစံသို့ ပြောင်းခြင်း


// Play / Pause ခလုတ် ထိန်းချုပ်ခြင်း
masterPlayBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        isPlaying = false;
        masterPlayBtn.innerText = "▶";//pause ကနေ play 
    } else {
        if(!audio.src) return; // သီချင်း လုံးဝမရွေးရသေးရင် ဘာမှမလုပ်ပါ
        audio.play();
        isPlaying = true;
        masterPlayBtn.innerText = "⏸";//play ကနေ pause
    }
});

// Next Button (နောက်သီချင်း)
document.getElementById('next-btn').addEventListener('click', () => {
    let nextIndex = currentSongIndex + 1;
    if (nextIndex >= trendingSongs.length) nextIndex = 0; // နောက်ဆုံးသီချင်းဆို အစပြန်သွားမယ်
    playSong(nextIndex);
});

// Prev Button (ရှေ့သီချင်း)
document.getElementById('prev-btn').addEventListener('click', () => {
    let prevIndex = currentSongIndex - 1;
    if (prevIndex < 0) prevIndex = trendingSongs.length - 1;
    playSong(prevIndex);
});


// Volume အတိုးအကျယ် ထိန်းချုပ်ခြင်း
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

// သီချင်းတစ်ပုဒ်ပြီးသွားရင် နောက်တစ်ပုဒ် အလိုအလျောက် ဆက်ဖွင့်ခြင်း
audio.addEventListener('ended', () => {
    document.getElementById('next-btn').click();
});


document.addEventListener("DOMContentLoaded", loadSongs);