const state = {
  style: 'classic',
  decorations: [],
  snowActive: false,
  lightsActive: false,
  musicActive: false,
  audio: null,
  shownMessages: new Set()
};

export const getState = () => state;

export const setStyle = (style) => {
  state.style = style;
};

export const setSnowActive = (active) => {
  state.snowActive = active;
};

export const setLightsActive = (active) => {
  state.lightsActive = active;
};

export const setMusicActive = (active) => {
  state.musicActive = active;
};

export const setAudio = (audio) => {
  state.audio = audio;
};

export const addDecoration = (decoration) => {
  state.decorations.push(decoration);
};

export const removeDecoration = (id) => {
  state.decorations = state.decorations.filter(d => d.id !== id);
};

export const clearDecorations = () => {
  state.decorations = [];
};

export const updateDecorationPosition = (id, x, y) => {
  const dec = state.decorations.find(d => d.id === id);
  if (dec) {
    dec.position.x = x;
    dec.position.y = y;
  }
};

export const addShownMessage = (key) => {
  state.shownMessages.add(key);
};

export const hasShownMessage = (key) => {
  return state.shownMessages.has(key);
};

export const removeShownMessage = (key) => {
  state.shownMessages.delete(key);
};

export { state };
