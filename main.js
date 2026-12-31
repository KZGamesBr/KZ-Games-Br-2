// Alternância de tema
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('kz-theme');

if (savedTheme === 'light') {
  document.body.classList.add('light');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('kz-theme', isLight ? 'light' : 'dark');
});

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Efeito de digitação (typewriter)
const words = ['jogos incríveis.', 'aplicativos úteis.', 'sites modernos.', 'ideias com IA.'];
const typewriterEl = document.getElementById('typewriter');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = words[wordIndex];
  typewriterEl.textContent = current.substring(0, charIndex);

  if (!isDeleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 90);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, isDeleting ? 1200 : 300);
  }
}
typeEffect();

// Animação ao rolar a página (scroll reveal)
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

reveals.forEach((el) => observer.observe(el));

// Fundo animado de partículas vermelhas
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5
  });
}

function animateBg() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 42, 42, 0.55)';
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255, 42, 42, ${0.15 * (1 - dist / 120)})`;
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animateBg);
}
animateBg();

// Envio do formulário via mailto:
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const destinoEmail = 'kzgamesbrfc@gmail.com';

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const emailUsuario = document.getElementById('emailUsuario').value.trim();
  const assunto = document.getElementById('assunto').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  const corpoEmail = [
    `Nome: ${nome}`,
    `E-mail do remetente: ${emailUsuario}`,
    '',
    'Mensagem:',
    mensagem
  ].join('\n');

  const mailtoUrl =
    `mailto:${encodeURIComponent(destinoEmail)}` +
    `?subject=${encodeURIComponent(assunto)}` +
    `&body=${encodeURIComponent(corpoEmail)}`;

  formFeedback.textContent = 'Abrindo seu aplicativo de e-mail...';
  window.location.href = mailtoUrl;
});
