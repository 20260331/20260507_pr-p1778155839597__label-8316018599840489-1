import {
  state,
  setStyle,
  setSnowActive,
  setLightsActive,
  setMusicActive
} from './state.js';

import { initAudio, toggleMusic } from './audio.js';
import { drawTree, updateCanvasBackground } from './tree-renderer.js';
import { startSnowAnimation, stopSnowAnimation, initSnowCanvas } from './snow-animation.js';
import { addNewDecoration, clearAllDecorations, renderDecorations } from './decorations.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.style-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const style = btn.dataset.style;
      setStyle(style);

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
        setSnowActive(state.snowActive);
        btn.classList.toggle('active', state.snowActive);
        if (state.snowActive) {
          startSnowAnimation();
        } else {
          stopSnowAnimation();
        }
      } else if (effect === 'music') {
        state.musicActive = !state.musicActive;
        setMusicActive(state.musicActive);
        btn.classList.toggle('active', state.musicActive);
        toggleMusic(state.musicActive);
      } else if (effect === 'lights') {
        state.lightsActive = !state.lightsActive;
        setLightsActive(state.lightsActive);
        btn.classList.toggle('active', state.lightsActive);
        drawTree();
      }
    });
  });

  document.querySelectorAll('.decoration-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      const color = btn.dataset.color;
      addNewDecoration(type, color);
    });
  });

  document.querySelector('.clear-btn').addEventListener('click', () => {
    clearAllDecorations();
  });

  initAudio();
  drawTree();
  updateCanvasBackground();
  initSnowCanvas();
});
