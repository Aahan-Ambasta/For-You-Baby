const sky = document.querySelector('.sky');
const moon = document.getElementById('moon');

// Expanded set of notes for variety and depth
const notes = [
  "You are my peace ❤️",
  "Under the moon… just us",
  "Your smile is my sunrise",
  "I Love You always",
  "6:30… our time",
  "Every night, you're my first and last thought",
  "Our story is my favorite chapter",
  "With you, even silence feels full",
  "You make the ordinary magical",
  "Always yours, in every sky"
];

function randomPosition(max) { 
  return Math.random() * max; 
}

// Hearts drift slower and in more volume for a longer visual rhythm
function spawnHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = Math.random() > 0.5 ? '❤' : '😘';
  heart.style.left = randomPosition(window.innerWidth) + 'px';
  heart.style.bottom = '-20px';
  heart.style.animationDuration = (10 + Math.random()*8) + 's';
  sky.appendChild(heart);
  setTimeout(()=>heart.remove(), 20000);
}

// Notes linger longer on screen so she can read them without rush
function spawnNote() {
  const note = document.createElement('div');
  note.className = 'note';
  note.textContent = notes[Math.floor(Math.random()*notes.length)];
  note.style.left = randomPosition(window.innerWidth - 140) + 'px';
  note.style.bottom = '-20px';
  note.style.animationDuration = (14 + Math.random()*6) + 's';
  sky.appendChild(note);
  setTimeout(()=>note.remove(), 22000);
}

// More stars and a twinkle loop to create an endless night sky
function spawnStar() {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random()*2+1;
  star.style.width = size+'px';
  star.style.height = size+'px';
  star.style.top = randomPosition(window.innerHeight) + 'px';
  star.style.left = randomPosition(window.innerWidth) + 'px';
  star.style.opacity = Math.random() * 0.8 + 0.2;
  star.style.animation = `twinkle ${2 + Math.random()*4}s infinite alternate`;
  sky.appendChild(star);
}

// Create subtle twinkle
const style = document.createElement('style');
style.textContent = `
@keyframes twinkle {
  from { opacity: 0.2; }
  to { opacity: 1; }
}`;
document.head.appendChild(style);

// Initial starfield
for(let i=0; i<60; i++) spawnStar();

// Keep hearts and notes coming at varied intervals so it never feels “looped”
setInterval(spawnHeart, 1800);
setInterval(spawnNote, 4000 + Math.random()*1500);

// Moon click: gentle glow burst + extra hearts
moon.addEventListener('click', ()=>{
  moon.style.transition = 'box-shadow 0.6s ease';
  moon.style.boxShadow = '0 0 45px #fff';
  for(let i=0; i<8; i++) spawnHeart();
  setTimeout(()=>moon.style.boxShadow = '0 0 20px #fff', 800);
});

// Idle shimmer on the moon for a premium, alive feel
setInterval(()=>{
  moon.style.boxShadow = '0 0 25px #fff';
  setTimeout(()=>moon.style.boxShadow = '0 0 20px #fff', 1000);
}, 3200);
