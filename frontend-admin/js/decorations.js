import { state, addDecoration, removeDecoration, clearDecorations, updateDecorationPosition } from './state.js';
import { showToast } from './toast.js';

const typeNames = {
  star: '星星',
  ornament: '装饰球',
  gift: '礼物',
  light: '彩灯',
  candy: '糖果'
};

function createDecorationElement(type, color) {
  if (type === 'ornament') {
    const ornament = document.createElement('div');
    ornament.className = 'decoration-ornament';
    ornament.style.backgroundColor = color;
    return ornament;
  } else if (type === 'star') {
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    star.setAttribute('viewBox', '0 0 24 24');
    star.setAttribute('fill', 'currentColor');
    star.setAttribute('class', 'decoration-star');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z');
    star.appendChild(path);
    return star;
  } else if (type === 'gift') {
    const gift = document.createElement('div');
    gift.className = 'decoration-gift';
    gift.style.backgroundColor = color;
    return gift;
  } else if (type === 'light') {
    const light = document.createElement('div');
    light.className = 'decoration-light';
    light.style.backgroundColor = color;
    return light;
  }
  return null;
}

function makeDraggable(element, id) {
  let isDragging = false;
  let startX, startY, initialX, initialY;
  let moveHandler, upHandler;

  element.addEventListener('mousedown', (e) => {
    isDragging = true;
    element.classList.add('dragging');
    startX = e.clientX;
    startY = e.clientY;
    const dec = state.decorations.find(d => d.id === id);
    if (dec) {
      initialX = dec.position.x;
      initialY = dec.position.y;
    }
    e.preventDefault();
    e.stopPropagation();
  });

  moveHandler = (e) => {
    if (!isDragging) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const container = element.parentElement;
    const rect = container.getBoundingClientRect();

    const newX = Math.max(0, Math.min(rect.width - 32, initialX + dx));
    const newY = Math.max(0, Math.min(rect.height - 32, initialY + dy));

    element.style.left = `${newX}px`;
    element.style.top = `${newY}px`;

    updateDecorationPosition(id, newX, newY);
  };

  upHandler = () => {
    if (isDragging) {
      isDragging = false;
      element.classList.remove('dragging');
    }
  };

  document.addEventListener('mousemove', moveHandler);
  document.addEventListener('mouseup', upHandler);
}

export function addNewDecoration(type, color) {
  const newDec = {
    id: Math.random().toString(36).substring(2, 9),
    type,
    color,
    position: { x: 150 + Math.random() * 100, y: 200 + Math.random() * 200 },
    scale: 1
  };

  addDecoration(newDec);
  renderDecorations();
  showToast(`已添加${typeNames[type] || type}！拖拽可移动。`, 'success');
}

export function removeSingleDecoration(id) {
  removeDecoration(id);
  renderDecorations();
  showToast('装饰已移除', 'info');
}

export function clearAllDecorations() {
  clearDecorations();
  renderDecorations();
  showToast('所有装饰已清空', 'info');
}

export function renderDecorations() {
  const layer = document.getElementById('decoration-layer');
  layer.innerHTML = '';

  state.decorations.forEach(dec => {
    const item = document.createElement('div');
    item.className = 'decoration-item';
    item.id = `dec-${dec.id}`;
    item.style.left = `${dec.position.x}px`;
    item.style.top = `${dec.position.y}px`;
    item.style.color = dec.color;

    const decorationEl = createDecorationElement(dec.type, dec.color);
    if (decorationEl) {
      item.appendChild(decorationEl);
    }

    makeDraggable(item, dec.id);
    layer.appendChild(item);
  });
}
