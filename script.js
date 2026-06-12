const intro = document.getElementById('intro');
const enterBtn = document.getElementById('enterBtn');
const audio = document.getElementById('bgMusic');
const playToggle = document.getElementById('playToggle');
const musicStatus = document.getElementById('musicStatus');
const volume = document.getElementById('volume');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.getElementById('closeLightbox');

audio.volume = Number(volume.value);

function updatePlayer() {
  const playing = !audio.paused;
  playToggle.textContent = playing ? '❚❚' : '▶';
  musicStatus.textContent = playing ? 'tocando' : 'pausada';
}

async function startMusic() {
  intro.classList.add('hidden');
  try {
    await audio.play();
  } catch (error) {
    musicStatus.textContent = 'aperte play para tocar';
  }
  updatePlayer();
}

enterBtn.addEventListener('click', startMusic);
playToggle.addEventListener('click', async () => {
  if (audio.paused) {
    try { await audio.play(); } catch (error) { musicStatus.textContent = 'bloqueada pelo navegador'; }
  } else {
    audio.pause();
  }
  updatePlayer();
});
volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
audio.addEventListener('play', updatePlayer);
audio.addEventListener('pause', updatePlayer);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.querySelectorAll('.photo-card').forEach((button) => {
  button.addEventListener('click', () => {
    lightboxImg.src = button.dataset.full;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closePhoto() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}
closeLightbox.addEventListener('click', closePhoto);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePhoto();
});

function createParticle() {
  const particle = document.createElement('span');
  particle.className = 'particle';
  particle.style.left = `${Math.random() * 100}vw`;
  particle.style.bottom = '-20px';
  particle.style.animationDuration = `${6 + Math.random() * 7}s`;
  particle.style.background = Math.random() > .5 ? 'var(--pink)' : 'var(--cyan)';
  particle.style.boxShadow = Math.random() > .5 ? '0 0 14px var(--pink)' : '0 0 14px var(--cyan)';
  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), 14000);
}

setInterval(createParticle, 420);
updatePlayer();
