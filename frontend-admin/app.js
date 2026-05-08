import state from './state.js';
import { initAudio, toggleMusic } from './audio.js';
import { drawTree, updateCanvasBackground } from './tree.js';
import { startSnowAnimation, stopSnowAnimation } from './snow.js';
import { addDecoration, clearDecorations } from './decorations.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.style-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const style = btn.dataset.style;
      state.style = style;

      document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      drawTree();
      updateCanvasBackground();
    });
  });

  document.querySelector('.style-btn[data-style="classic"]').classList.add('active');

  document.querySelectorAll('.effect-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const effect = btn.dataset.effect;

      if (effect === 'snow') {
        state.snowActive = !state.snowActive;
        btn.classList.toggle('active', state.snowActive);
        if (state.snowActive) {
          startSnowAnimation();
        } else {
          stopSnowAnimation();
        }
      } else if (effect === 'music') {
        state.musicActive = !state.musicActive;
        btn.classList.toggle('active', state.musicActive);
        toggleMusic(state.musicActive);
      } else if (effect === 'lights') {
        state.lightsActive = !state.lightsActive;
        btn.classList.toggle('active', state.lightsActive);
        drawTree();
      }
    });
  });

  document.querySelectorAll('.decoration-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      const color = btn.dataset.color;
      addDecoration(type, color);
    });
  });

  document.querySelector('.clear-btn').addEventListener('click', () => {
    clearDecorations();
  });

  initAudio();
  drawTree();
  updateCanvasBackground();

  const canvas = document.getElementById('snow-canvas');
  if (canvas) {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth || 400;
    canvas.height = container.clientHeight || 600;
  }
});
