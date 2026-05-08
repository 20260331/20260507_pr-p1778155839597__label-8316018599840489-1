import state from './state.js';
import { showToast } from './toast.js';

export function initAudio() {
  if (!state.audio) {
    try {
      state.audio = new Audio('https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3?filename=jingle-bells-violin-127739.mp3');
      state.audio.loop = true;
      state.audio.volume = 0.3;

      state.audio.addEventListener('error', () => {
        console.warn('Audio file failed to load');
        showToast('背景音乐不可用', 'info');
      });
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }
}

export function toggleMusic(active) {
  state.musicActive = active;
  if (state.audio) {
    state.audio.volume = 0.3;
    if (active) {
      state.audio.play().catch(() => {
        showToast('点击任意位置启用音频自动播放', 'info');
      });

      const volumeInterval = setInterval(() => {
        if (state.audio && state.audio.volume !== 0.3) {
          state.audio.volume = 0.3;
        }
        if (!state.musicActive) {
          clearInterval(volumeInterval);
        }
      }, 100);
    } else {
      state.audio.pause();
    }
  }
}
