import state from './state.js';
import { showToast } from './toast.js';

const typeNames = {
  star: '星星',
  ornament: '装饰球',
  gift: '礼物',
  light: '彩灯',
  candy: '糖果'
};

function makeDraggable(element, id) {
  let isDragging = false;
  let startX, startY, initialX, initialY;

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

  const moveHandler = (e) => {
    if (!isDragging) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const container = element.parentElement;
    const rect = container.getBoundingClientRect();

    const newX = Math.max(0, Math.min(rect.width - 32, initialX + dx));
    const newY = Math.max(0, Math.min(rect.height - 32, initialY + dy));

    element.style.left = `${newX}px`;
    element.style.top = `${newY}px`;

    const dec = state.decorations.find(d => d.id === id);
    if (dec) {
      dec.position.x = newX;
      dec.position.y = newY;
    }
  };

  const upHandler = () => {
    if (isDragging) {
      isDragging = false;
      element.classList.remove('dragging');
    }
  };

  document.addEventListener('mousemove', moveHandler);
  document.addEventListener('mouseup', upHandler);
}

function renderDecorations() {
  const layer = document.getElementById('decoration-layer');
  layer.innerHTML = '';

  state.decorations.forEach(dec => {
    const item = document.createElement('div');
    item.className = 'decoration-item';
    item.id = `dec-${dec.id}`;
    item.style.left = `${dec.position.x}px`;
    item.style.top = `${dec.position.y}px`;
    item.style.color = dec.color;

    if (dec.type === 'ornament') {
      const ornament = document.createElement('div');
      ornament.className = 'decoration-ornament';
      ornament.style.backgroundColor = dec.color;
      item.appendChild(ornament);
    } else if (dec.type === 'star') {
      const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      star.setAttribute('viewBox', '0 0 24 24');
      star.setAttribute('fill', 'currentColor');
      star.className = 'decoration-star';
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z');
      star.appendChild(path);
      item.appendChild(star);
    } else if (dec.type === 'gift') {
      const gift = document.createElement('div');
      gift.className = 'decoration-gift';
      gift.style.backgroundColor = dec.color;
      item.appendChild(gift);
    } else if (dec.type === 'light') {
      const light = document.createElement('div');
      light.className = 'decoration-light';
      light.style.backgroundColor = dec.color;
      item.appendChild(light);
    }

    makeDraggable(item, dec.id);
    layer.appendChild(item);
  });
}

export function addDecoration(type, color) {
  const newDec = {
    id: Math.random().toString(36).substring(2, 9),
    type,
    color,
    position: { x: 150 + Math.random() * 100, y: 200 + Math.random() * 200 },
    scale: 1
  };

  state.decorations.push(newDec);
  renderDecorations();
  showToast(`已添加${typeNames[type] || type}！拖拽可移动。`, 'success');
}

export function removeDecoration(id) {
  state.decorations = state.decorations.filter(d => d.id !== id);
  renderDecorations();
  showToast('装饰已移除', 'info');
}

export function clearDecorations() {
  state.decorations = [];
  renderDecorations();
  showToast('所有装饰已清空', 'info');
}
