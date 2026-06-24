const name = localStorage.getItem('birthdayName') || 'You';
document.getElementById('insideHeading').textContent = 'Happy Birthday, ' + name + '!!';
document.getElementById('insideMsg').textContent =
  'Dear ' + name + ',  Happy Birthday! 🎉🥳 Wishing you happiness, success and lots of fun. May all your dreams come true. Enjoy your special day!'

// ---------- Background decorations (stars, balloons, comets) ----------
const sky = document.getElementById('sky');

// twinkling stars
for (let i = 0; i < 50; i++) {
  const s = document.createElement('div');
  s.className = 'star-dot';
  const size = Math.random() * 2 + 1;
  s.style.width = s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + 'vw';
  s.style.top = Math.random() * 100 + 'vh';
  s.style.animationDelay = Math.random() * 3 + 's';
  sky.appendChild(s);
}

// floating balloons
const balloonEmojis = ['🎈', '🎈', '🎈'];
for (let i = 0; i < 6; i++) {
  const b = document.createElement('div');
  b.className = 'balloon';
  b.textContent = balloonEmojis[i % balloonEmojis.length];
  b.style.left = Math.random() * 90 + 'vw';
  b.style.animationDuration = (9 + Math.random() * 8) + 's';
  b.style.animationDelay = Math.random() * 8 + 's';
  sky.appendChild(b);
}

// comet / shooting star streaks
for (let i = 0; i < 5; i++) {
  const c = document.createElement('div');
  c.className = 'comet';
  c.style.top = Math.random() * 50 + 'vh';
  c.style.left = (50 + Math.random() * 50) + 'vw';
  c.style.animationDuration = (4 + Math.random() * 4) + 's';
  c.style.animationDelay = Math.random() * 6 + 's';
  sky.appendChild(c);
}

// ---------- Book open/close toggle ----------
function toggleBook() {
  document.getElementById('book').classList.toggle('open');
}

function goBack() {
  document.body.style.transition = 'opacity 0.5s ease';
  document.body.style.opacity = '0';
  setTimeout(() => { window.location.href = 'birthday-main.html'; }, 500);
}
