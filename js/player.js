const tracks = [
  { title: "Needs", artist: "Tinashe", file: "audio/needs-tinashe.mp3" },
  { title: "Haircut", artist: "Ryan Beatty", file: "audio/haircut-ryanbeatty.mp3" },
  { title: "Constant Repeat", artist: "Charli xcx", file: "audio/constantrepeat-charlixcx.mp3" },
  { title: "Touch", artist: "Alice Phoebe Lou", file: "audio/touch-alicephoebelou.mp3" },
  { title: "Why Are Sundays So Depressing", artist: "The Strokes", file: "audio/wassd-thestrokes.mp3" },
  { title: "Summer Girl", artist: "Jamiroquai", file: "audio/summergirl-jamiroquai.mp3" },
  { title: "Hoagy's Place", artist: "Oracle Sisters", file: "audio/hoagysplace-oraclesisters.mp3" },
  { title: "My Big Secret", artist: "Britney Spears", file: "audio/mybigsecret-britney.mp3" },
  { title: "Razorblade", artist: "The Strokes", file: "audio/razorblade-thestrokes.mp3" },
  { title: "oh my love", artist: "FKA twigs", file: "audio/ohmylove-fkatwigs.mp3" }
];

const audio = document.getElementById('audio-player');
const tracklistEl = document.getElementById('tracklist');
const nowPlayingEl = document.getElementById('now-playing');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentIndex = 0;

function renderTracklist() {
  tracklistEl.innerHTML = '';
  tracks.forEach((track, i) => {
    const li = document.createElement('li');
    if (i === currentIndex) li.classList.add('active');
    li.innerHTML = `<span>${i + 1}. ${track.title}</span><span>${track.artist}</span>`;
    li.addEventListener('click', () => loadTrack(i, true));
    tracklistEl.appendChild(li);
  });
}

function loadTrack(index, autoPlay = false) {
  currentIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentIndex];
  audio.src = track.file;
  nowPlayingEl.innerHTML = `<strong>Now Playing:</strong> ${track.title} – ${track.artist}`;
  renderTracklist();
  if (autoPlay) {
    audio.play();
    playPauseBtn.textContent = '❚❚ Pause';
  }
}

playPauseBtn.addEventListener('click', () => {
  if (!audio.src) {
    loadTrack(0, true);
    return;
  }
  if (audio.paused) {
    audio.play();
    playPauseBtn.textContent = '❚❚ Pause';
  } else {
    audio.pause();
    playPauseBtn.textContent = '▶ Play';
  }
});

prevBtn.addEventListener('click', () => loadTrack(currentIndex - 1, true));
nextBtn.addEventListener('click', () => loadTrack(currentIndex + 1, true));
audio.addEventListener('ended', () => loadTrack(currentIndex + 1, true));

renderTracklist();