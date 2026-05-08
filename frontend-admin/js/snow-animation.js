import { state } from './state.js';

let snowParticles = [];
let snowAnimationFrame = null;

function createSnowParticles(canvas, maxParticles = 100) {
  snowParticles = [];
  for (let i = 0; i < maxParticles; i++) {
    snowParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      d: Math.random() * maxParticles
    });
  }
}

export function startSnowAnimation() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const container = canvas.parentElement;

  function resize() {
    canvas.width = container.clientWidth || 400;
    canvas.height = container.clientHeight || 600;
  }
  resize();

  if (snowParticles.length === 0) {
    createSnowParticles(canvas);
  }

  let angle = 0;

  function animate() {
    if (!state.snowActive) {
      if (snowAnimationFrame) {
        cancelAnimationFrame(snowAnimationFrame);
        snowAnimationFrame = null;
      }
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.beginPath();

    angle += 0.01;
    for (let i = 0; i < snowParticles.length; i++) {
      const p = snowParticles[i];
      ctx.moveTo(p.x, p.y);
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);

      p.y += Math.cos(angle + p.d) + 1 + p.r / 2;
      p.x += Math.sin(angle) * 2;

      if (p.x > canvas.width + 5 || p.x < -5 || p.y > canvas.height) {
        if (i % 3 > 0) {
          snowParticles[i] = { x: Math.random() * canvas.width, y: -10, r: p.r, d: p.d };
        } else {
          if (Math.sin(angle) > 0) {
            snowParticles[i] = { x: -5, y: Math.random() * canvas.height, r: p.r, d: p.d };
          } else {
            snowParticles[i] = { x: canvas.width + 5, y: Math.random() * canvas.height, r: p.r, d: p.d };
          }
        }
      }
    }
    ctx.fill();

    snowAnimationFrame = requestAnimationFrame(animate);
  }

  animate();
}

export function stopSnowAnimation() {
  if (snowAnimationFrame) {
    cancelAnimationFrame(snowAnimationFrame);
    snowAnimationFrame = null;
  }
  const canvas = document.getElementById('snow-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function initSnowCanvas() {
  const canvas = document.getElementById('snow-canvas');
  if (canvas) {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth || 400;
    canvas.height = container.clientHeight || 600;
  }
}
