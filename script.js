const heartsLayer = document.getElementById('hearts');
const messageEl = document.getElementById('message');
const btnSurprise = document.getElementById('btnSurprise');
const btnChange = document.getElementById('btnChange');

const phrases = [
  'Obrigado(a) por ser meu lugar favorito no mundo.\n— com amor',
  'Você é meu sim todos os dias.\n— com amor',
  'Meu coração sorri quando é com você.\n— com amor',
  'Que a gente continue se escolhendo, com calma e carinho.\n— com amor',
];

function setMessage(text){
  const [first, second] = text.split('\n');
  messageEl.innerHTML = `${escapeHtml(first)}<span class="signature">${escapeHtml(second || '— com amor')}</span>`;
}

function escapeHtml(str){
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function rand(min, max){
  return Math.random() * (max - min) + min;
}

function spawnHeart(x, y){
  const heart = document.createElement('div');
  heart.className = 'heart';

  const size = rand(10, 18);
  const hue = rand(330, 360);
  const sat = rand(70, 95);
  const lit = rand(55, 65);

  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.left = `${x - size/2}px`;
  heart.style.top = `${y - size/2}px`;
  heart.style.background = `hsl(${hue} ${sat}% ${lit}%)`;
  heart.style.filter = 'drop-shadow(0 10px 18px rgba(255,45,109,.25))';

  heartsLayer.appendChild(heart);

  const remove = () => heart.remove();
  heart.addEventListener('animationend', remove, { once: true });
  setTimeout(remove, 2000);
}

function burst(x, y, count = 14){
  for(let i=0;i<count;i++){
    setTimeout(() => {
      const dx = rand(-24, 24);
      const dy = rand(-8, 18);
      spawnHeart(x + dx, y + dy);
    }, i * 18);
  }
}

document.addEventListener('pointerdown', (e) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  burst(e.clientX, e.clientY, 10);
});

btnSurprise.addEventListener('click', () => {
  const rect = btnSurprise.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  burst(x, y, 22);
});

btnChange.addEventListener('click', () => {
  const next = phrases[Math.floor(Math.random() * phrases.length)];
  setMessage(next);
});

setMessage(phrases[0]);
