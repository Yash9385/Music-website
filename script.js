// Live search (aapka pehle ka code)
const searchInput = document.getElementById('searchInput');
const songs = document.querySelectorAll('.song');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  songs.forEach(song => {
    const title = song.querySelector('h3').textContent.toLowerCase();
    song.style.display = title.includes(query) ? 'block' : 'none';
  });
});

// --- Single audio play ---
const allAudios = document.querySelectorAll('audio');

allAudios.forEach(audio => {
  audio.addEventListener('play', () => {
    allAudios.forEach(other => {
      if (other !== audio) other.pause();
    });
  });
});
