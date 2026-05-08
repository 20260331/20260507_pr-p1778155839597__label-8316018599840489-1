import { state, setAudio, setMusicActive } from './state.js';
import { showToast } from './toast.js';

const AUDIO_URL = 'https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3?filename=jingle-bells-violin-127739.mp3';

export function initAudio() {
  if (!state.audio) {
    try {
      const audio = new Audio(AUDIO_URL);
      audio.loop = true;
      audio.volume = 0.3;

      audio.addEventListener('error', () => {
        console.warn('Audio file failed to load');
        showToast('背景音乐不可用', 'info');
      });

      setAudio(audio);
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }
}

export function toggleMusic(active) {
  setMusicActive(active);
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
