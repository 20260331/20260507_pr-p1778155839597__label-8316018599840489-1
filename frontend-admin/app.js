// State Management
const state = {
  style: 'classic',
  decorations: [],
  snowActive: false,
  lightsActive: false,
  musicActive: false,
  audio: null,
  shownMessages: new Set()
};

// Toast System
function showToast(message, type = 'info') {
  const messageKey = `${message}-${type}`;
  if (state.shownMessages.has(messageKey)) {
    return;
  }

  state.shownMessages.add(messageKey);

  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = {
    success: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    info: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  toast.innerHTML = `${icons[type]}<span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => {
      toast.remove();
      state.shownMessages.delete(messageKey);
    }, 300);
  }, 3000);
}

// Initialize Audio
function initAudio() {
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

// Audio Control
function toggleMusic(active) {
  state.musicActive = active;
  if (state.audio) {
    state.audio.volume = 0.3;
    if (active) {
      state.audio.play().catch(() => {
        showToast('点击任意位置启用音频自动播放', 'info');
      });

      // Keep volume fixed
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

// Draw SVG Tree
function drawTree() {
  const svg = document.getElementById('tree-svg');
  svg.innerHTML = '';

  if (state.style === 'classic') {
    drawClassicTree(svg);
  } else if (state.style === 'snowy') {
    drawSnowyTree(svg);
  } else if (state.style === 'neon') {
    drawNeonTree(svg);
  }
}

function drawClassicTree(svg) {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

  // Gradient
  const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  gradient.setAttribute('id', 'classicGreen');
  gradient.setAttribute('x1', '0%');
  gradient.setAttribute('y1', '0%');
  gradient.setAttribute('x2', '100%');
  gradient.setAttribute('y2', '0%');

  const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop1.setAttribute('offset', '0%');
  stop1.setAttribute('stop-color', '#165B33');
  const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop2.setAttribute('offset', '50%');
  stop2.setAttribute('stop-color', '#1A6D3E');
  const stop3 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop3.setAttribute('offset', '100%');
  stop3.setAttribute('stop-color', '#165B33');

  gradient.appendChild(stop1);
  gradient.appendChild(stop2);
  gradient.appendChild(stop3);

  // Filters
  const shadowFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  shadowFilter.setAttribute('id', 'shadow');
  const dropShadow = document.createElementNS('http://www.w3.org/2000/svg', 'feDropShadow');
  dropShadow.setAttribute('dx', '0');
  dropShadow.setAttribute('dy', '4');
  dropShadow.setAttribute('stdDeviation', '4');
  dropShadow.setAttribute('flood-opacity', '0.3');
  shadowFilter.appendChild(dropShadow);

  const lightFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  lightFilter.setAttribute('id', 'lightGlow');
  const gaussianBlur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
  gaussianBlur.setAttribute('stdDeviation', '3');
  gaussianBlur.setAttribute('result', 'coloredBlur');
  const feMerge = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
  const mergeNode1 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode1.setAttribute('in', 'coloredBlur');
  const mergeNode2 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode2.setAttribute('in', 'SourceGraphic');
  feMerge.appendChild(mergeNode1);
  feMerge.appendChild(mergeNode2);
  lightFilter.appendChild(gaussianBlur);
  lightFilter.appendChild(feMerge);

  defs.appendChild(gradient);
  defs.appendChild(shadowFilter);
  defs.appendChild(lightFilter);
  svg.appendChild(defs);

  // Trunk
  const trunk = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  trunk.setAttribute('x', '180');
  trunk.setAttribute('y', '500');
  trunk.setAttribute('width', '40');
  trunk.setAttribute('height', '60');
  trunk.setAttribute('fill', '#5D4037');
  svg.appendChild(trunk);

  // Leaves
  const paths = [
    { d: 'M200 100 L300 250 L100 250 Z' },
    { d: 'M200 200 L320 380 L80 380 Z' },
    { d: 'M200 330 L340 520 L60 520 Z' }
  ];

  paths.forEach(pathData => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData.d);
    path.setAttribute('fill', 'url(#classicGreen)');
    path.setAttribute('filter', state.lightsActive ? 'url(#lightGlow)' : 'url(#shadow)');
    if (state.lightsActive) {
      path.classList.add('tree-pulse');
      path.style.opacity = '0.9';
    }
    svg.appendChild(path);
  });
}

function drawSnowyTree(svg) {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

  const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
  gradient.setAttribute('id', 'snowWhite');
  gradient.setAttribute('x1', '0%');
  gradient.setAttribute('y1', '0%');
  gradient.setAttribute('x2', '0%');
  gradient.setAttribute('y2', '100%');

  const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop1.setAttribute('offset', '0%');
  stop1.setAttribute('stop-color', '#F0F2F5');
  const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
  stop2.setAttribute('offset', '100%');
  stop2.setAttribute('stop-color', '#CFD8DC');

  gradient.appendChild(stop1);
  gradient.appendChild(stop2);

  const lightFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  lightFilter.setAttribute('id', 'snowLightGlow');
  const gaussianBlur = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
  gaussianBlur.setAttribute('stdDeviation', '4');
  gaussianBlur.setAttribute('result', 'coloredBlur');
  const feMerge = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
  const mergeNode1 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode1.setAttribute('in', 'coloredBlur');
  const mergeNode2 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode2.setAttribute('in', 'SourceGraphic');
  feMerge.appendChild(mergeNode1);
  feMerge.appendChild(mergeNode2);
  lightFilter.appendChild(gaussianBlur);
  lightFilter.appendChild(feMerge);

  defs.appendChild(gradient);
  defs.appendChild(lightFilter);
  svg.appendChild(defs);

  const trunk = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  trunk.setAttribute('x', '185');
  trunk.setAttribute('y', '500');
  trunk.setAttribute('width', '30');
  trunk.setAttribute('height', '60');
  trunk.setAttribute('rx', '4');
  trunk.setAttribute('fill', '#90A4AE');
  svg.appendChild(trunk);

  const paths = [
    { d: 'M200 120 Q300 250 280 280 Q200 260 120 280 Q100 250 200 120 Z' },
    { d: 'M200 220 Q340 380 300 400 Q200 380 100 400 Q60 380 200 220 Z' },
    { d: 'M200 340 Q360 520 320 540 Q200 520 80 540 Q40 520 200 340 Z' }
  ];

  paths.forEach(pathData => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData.d);
    path.setAttribute('fill', 'url(#snowWhite)');
    if (state.lightsActive) {
      path.setAttribute('filter', 'url(#snowLightGlow)');
      path.classList.add('tree-pulse');
      path.style.opacity = '0.95';
    }
    svg.appendChild(path);
  });
}

function drawNeonTree(svg) {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

  // Enhanced neon glow filter with stronger effect
  const neonFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  neonFilter.setAttribute('id', 'neonGlow');
  neonFilter.setAttribute('x', '-50%');
  neonFilter.setAttribute('y', '-50%');
  neonFilter.setAttribute('width', '200%');
  neonFilter.setAttribute('height', '200%');

  const gaussianBlur1 = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
  gaussianBlur1.setAttribute('stdDeviation', '5');
  gaussianBlur1.setAttribute('result', 'coloredBlur1');

  const gaussianBlur2 = document.createElementNS('http://www.w3.org/2000/svg', 'feGaussianBlur');
  gaussianBlur2.setAttribute('stdDeviation', '2.5');
  gaussianBlur2.setAttribute('result', 'coloredBlur2');

  const feMerge = document.createElementNS('http://www.w3.org/2000/svg', 'feMerge');
  const mergeNode1 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode1.setAttribute('in', 'coloredBlur1');
  const mergeNode2 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode2.setAttribute('in', 'coloredBlur2');
  const mergeNode3 = document.createElementNS('http://www.w3.org/2000/svg', 'feMergeNode');
  mergeNode3.setAttribute('in', 'SourceGraphic');
  feMerge.appendChild(mergeNode1);
  feMerge.appendChild(mergeNode2);
  feMerge.appendChild(mergeNode3);

  neonFilter.appendChild(gaussianBlur1);
  neonFilter.appendChild(gaussianBlur2);
  neonFilter.appendChild(feMerge);

  // Scan line filter for cyberpunk effect
  const scanFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  scanFilter.setAttribute('id', 'scanLine');
  const turbulence = document.createElementNS('http://www.w3.org/2000/svg', 'feTurbulence');
  turbulence.setAttribute('baseFrequency', '0.9 0.9');
  turbulence.setAttribute('numOctaves', '1');
  turbulence.setAttribute('result', 'noise');
  const displacement = document.createElementNS('http://www.w3.org/2000/svg', 'feDisplacementMap');
  displacement.setAttribute('in', 'SourceGraphic');
  displacement.setAttribute('in2', 'noise');
  displacement.setAttribute('scale', '2');
  scanFilter.appendChild(turbulence);
  scanFilter.appendChild(displacement);

  defs.appendChild(neonFilter);
  defs.appendChild(scanFilter);
  svg.appendChild(defs);

  // Background grid pattern for cyberpunk feel
  const gridPattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
  gridPattern.setAttribute('id', 'cyberGrid');
  gridPattern.setAttribute('width', '40');
  gridPattern.setAttribute('height', '40');
  gridPattern.setAttribute('patternUnits', 'userSpaceOnUse');

  const gridRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  gridRect.setAttribute('width', '40');
  gridRect.setAttribute('height', '40');
  gridRect.setAttribute('fill', 'none');
  gridRect.setAttribute('stroke', '#00FFFF');
  gridRect.setAttribute('stroke-width', '0.5');
  gridRect.setAttribute('opacity', '0.15');
  gridPattern.appendChild(gridRect);
  defs.appendChild(gridPattern);

  // Background grid
  const bgGrid = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bgGrid.setAttribute('x', '0');
  bgGrid.setAttribute('y', '0');
  bgGrid.setAttribute('width', '400');
  bgGrid.setAttribute('height', '600');
  bgGrid.setAttribute('fill', 'url(#cyberGrid)');
  bgGrid.setAttribute('opacity', '0.3');
  svg.appendChild(bgGrid);

  // Trunk with enhanced design - filled and optimized colors
  // Main trunk fill
  const trunkFill = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  trunkFill.setAttribute('x', '190');
  trunkFill.setAttribute('y', '500');
  trunkFill.setAttribute('width', '20');
  trunkFill.setAttribute('height', '60');
  trunkFill.setAttribute('rx', '2');
  trunkFill.setAttribute('fill', 'rgba(0, 255, 255, 0.3)');
  trunkFill.setAttribute('filter', 'url(#neonGlow)');
  svg.appendChild(trunkFill);

  // Trunk border
  const trunk = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  trunk.setAttribute('x', '190');
  trunk.setAttribute('y', '500');
  trunk.setAttribute('width', '20');
  trunk.setAttribute('height', '60');
  trunk.setAttribute('rx', '2');
  trunk.setAttribute('fill', 'none');
  trunk.setAttribute('stroke', '#00FFFF');
  trunk.setAttribute('stroke-width', '3');
  trunk.setAttribute('filter', 'url(#neonGlow)');
  svg.appendChild(trunk);

  // Inner vertical line
  const trunkCenter = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  trunkCenter.setAttribute('x1', '200');
  trunkCenter.setAttribute('y1', '505');
  trunkCenter.setAttribute('x2', '200');
  trunkCenter.setAttribute('y2', '555');
  trunkCenter.setAttribute('stroke', '#00FF88');
  trunkCenter.setAttribute('stroke-width', '1.5');
  trunkCenter.setAttribute('opacity', '0.6');
  trunkCenter.setAttribute('filter', 'url(#neonGlow)');
  svg.appendChild(trunkCenter);

  // Horizontal detail lines with optimized colors
  const trunkDetails = [
    { y: '510', color: '#00FF88', opacity: '0.7' },
    { y: '525', color: '#FFFF00', opacity: '0.6' },
    { y: '540', color: '#00FF88', opacity: '0.7' },
    { y: '555', color: '#00FFFF', opacity: '0.5' }
  ];

  trunkDetails.forEach(detail => {
    const trunkLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    trunkLine.setAttribute('x1', '192');
    trunkLine.setAttribute('y1', detail.y);
    trunkLine.setAttribute('x2', '208');
    trunkLine.setAttribute('y2', detail.y);
    trunkLine.setAttribute('stroke', detail.color);
    trunkLine.setAttribute('stroke-width', '1.5');
    trunkLine.setAttribute('opacity', detail.opacity);
    trunkLine.setAttribute('filter', 'url(#neonGlow)');
    svg.appendChild(trunkLine);
  });

  // Side accent lines
  const trunkAccent1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  trunkAccent1.setAttribute('x1', '192');
  trunkAccent1.setAttribute('y1', '505');
  trunkAccent1.setAttribute('x2', '192');
  trunkAccent1.setAttribute('y2', '560');
  trunkAccent1.setAttribute('stroke', '#00FFFF');
  trunkAccent1.setAttribute('stroke-width', '1');
  trunkAccent1.setAttribute('opacity', '0.5');
  trunkAccent1.setAttribute('filter', 'url(#neonGlow)');
  svg.appendChild(trunkAccent1);

  const trunkAccent2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  trunkAccent2.setAttribute('x1', '208');
  trunkAccent2.setAttribute('y1', '505');
  trunkAccent2.setAttribute('x2', '208');
  trunkAccent2.setAttribute('y2', '560');
  trunkAccent2.setAttribute('stroke', '#00FFFF');
  trunkAccent2.setAttribute('stroke-width', '1');
  trunkAccent2.setAttribute('opacity', '0.5');
  trunkAccent2.setAttribute('filter', 'url(#neonGlow)');
  svg.appendChild(trunkAccent2);

  // Tree paths with vibrant colors and enhanced design - filled with optimized colors
  const paths = [
    { d: 'M200 100 L300 250 L100 250 Z', stroke: '#00FFFF', strokeWidth: '3.5', fill: 'rgba(0, 255, 255, 0.5)' },
    { d: 'M200 200 L320 380 L80 380 Z', stroke: '#00FF88', strokeWidth: '3.5', fill: 'rgba(0, 255, 136, 0.5)' },
    { d: 'M200 330 L340 520 L60 520 Z', stroke: '#FFFF00', strokeWidth: '3.5', fill: 'rgba(255, 255, 0, 0.5)' }
  ];

  paths.forEach((pathData, index) => {
    // Main filled path with stronger opacity
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData.d);
    path.setAttribute('fill', pathData.fill);
    path.setAttribute('stroke', pathData.stroke);
    path.setAttribute('stroke-width', pathData.strokeWidth);
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('filter', 'url(#neonGlow)');
    if (state.lightsActive) {
      path.classList.add('tree-pulse');
    }
    svg.appendChild(path);

    // Inner structure lines to fill the tree (only when lights are off)
    if (!state.lightsActive) {
      const innerLines = [];
      if (index === 0) {
        // Top layer inner lines - more detailed
        innerLines.push(
          { d: 'M200 120 L250 200 L150 200 Z', fill: 'rgba(0, 255, 255, 0.25)', stroke: '#00FFFF', opacity: '0.6' },
          { d: 'M200 140 L230 180 L170 180 Z', fill: 'rgba(0, 255, 255, 0.2)', stroke: '#00FFFF', opacity: '0.5' },
          { d: 'M200 160 L220 170 L180 170 Z', fill: 'rgba(0, 255, 255, 0.15)', stroke: '#00FFFF', opacity: '0.4' },
          { d: 'M200 100 L200 250 L200 100 Z', fill: 'none', stroke: '#00FFFF', opacity: '0.3', strokeWidth: '1' }
        );
      } else if (index === 1) {
        // Middle layer inner lines - more detailed
        innerLines.push(
          { d: 'M200 220 L280 320 L120 320 Z', fill: 'rgba(0, 255, 136, 0.25)', stroke: '#00FF88', opacity: '0.6' },
          { d: 'M200 260 L260 360 L140 360 Z', fill: 'rgba(0, 255, 136, 0.2)', stroke: '#00FF88', opacity: '0.5' },
          { d: 'M200 300 L240 340 L160 340 Z', fill: 'rgba(0, 255, 136, 0.15)', stroke: '#00FF88', opacity: '0.4' },
          { d: 'M200 200 L200 380 L200 200 Z', fill: 'none', stroke: '#00FF88', opacity: '0.3', strokeWidth: '1' }
        );
      } else {
        // Bottom layer inner lines - more detailed
        innerLines.push(
          { d: 'M200 400 L280 480 L120 480 Z', fill: 'rgba(255, 255, 0, 0.2)', stroke: '#FFFF00', opacity: '0.5' },
          { d: 'M200 450 L260 500 L140 500 Z', fill: 'rgba(255, 255, 0, 0.15)', stroke: '#FFFF00', opacity: '0.4' },
          { d: 'M200 330 L200 520 L200 330 Z', fill: 'none', stroke: '#FFFF00', opacity: '0.3', strokeWidth: '1' }
        );
      }

      innerLines.forEach(lineData => {
        const innerPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        innerPath.setAttribute('d', lineData.d);
        if (lineData.fill && lineData.fill !== 'none') {
          innerPath.setAttribute('fill', lineData.fill);
        } else {
          innerPath.setAttribute('fill', 'none');
        }
        innerPath.setAttribute('stroke', lineData.stroke);
        innerPath.setAttribute('stroke-width', lineData.strokeWidth || '1.5');
        innerPath.setAttribute('opacity', lineData.opacity);
        innerPath.setAttribute('filter', 'url(#neonGlow)');
        svg.appendChild(innerPath);
      });

      // Inner glow line (only when lights are off)
      const innerPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      innerPath.setAttribute('d', pathData.d);
      innerPath.setAttribute('fill', 'none');
      innerPath.setAttribute('stroke', pathData.stroke);
      innerPath.setAttribute('stroke-width', '1.5');
      innerPath.setAttribute('opacity', '0.8');
      innerPath.setAttribute('filter', 'url(#neonGlow)');
      svg.appendChild(innerPath);
    }
  });

  // Enhanced grid lines with more details
  const gridLines = [
    { d: 'M200 100 L200 520', stroke: '#00FFFF', opacity: '0.7', strokeWidth: '2', dasharray: '5,5' },
    { d: 'M150 250 L250 250', stroke: '#00FF88', opacity: '0.5', strokeWidth: '1.5', dasharray: '3,3' },
    { d: 'M170 315 L230 315', stroke: '#00FFFF', opacity: '0.4', strokeWidth: '1', dasharray: '2,2' },
    { d: 'M120 190 L280 190', stroke: '#00FF88', opacity: '0.3', strokeWidth: '1', dasharray: '2,2' }
  ];

  gridLines.forEach(line => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', line.d);
    path.setAttribute('stroke', line.stroke);
    path.setAttribute('stroke-width', line.strokeWidth);
    path.setAttribute('opacity', line.opacity);
    if (line.dasharray) {
      path.setAttribute('stroke-dasharray', line.dasharray);
    }
    path.setAttribute('filter', 'url(#neonGlow)');
    svg.appendChild(path);
  });

  // Enhanced decorative nodes with rings
  const nodes = [
    { cx: '200', cy: '100', r: '4', fill: '#00FFFF', ring: true },
    { cx: '100', cy: '250', r: '3.5', fill: '#00FF88', ring: true },
    { cx: '300', cy: '250', r: '3.5', fill: '#00FF88', ring: true },
    { cx: '80', cy: '380', r: '3.5', fill: '#FFFF00', ring: true },
    { cx: '320', cy: '380', r: '3.5', fill: '#FFFF00', ring: true },
    { cx: '60', cy: '520', r: '3.5', fill: '#00FFFF', ring: true },
    { cx: '340', cy: '520', r: '3.5', fill: '#00FFFF', ring: true },
    { cx: '200', cy: '250', r: '2', fill: '#00FFFF', ring: false }
  ];

  nodes.forEach(node => {
    // Outer ring
    if (node.ring) {
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('cx', node.cx);
      ring.setAttribute('cy', node.cy);
      ring.setAttribute('r', (parseFloat(node.r) + 2).toString());
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', node.fill);
      ring.setAttribute('stroke-width', '1');
      ring.setAttribute('opacity', '0.5');
      ring.setAttribute('filter', 'url(#neonGlow)');
      svg.appendChild(ring);
    }

    // Main node
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', node.cx);
    circle.setAttribute('cy', node.cy);
    circle.setAttribute('r', node.r);
    circle.setAttribute('fill', node.fill);
    circle.setAttribute('filter', 'url(#neonGlow)');
    if (state.lightsActive) {
      circle.classList.add('tree-pulse');
    }
    svg.appendChild(circle);
  });

  // Add data stream lines (vertical flowing lines)
  const dataStreams = [
    { x: '50', y1: '0', y2: '600', color: '#00FFFF', opacity: '0.2', speed: '1' },
    { x: '350', y1: '0', y2: '600', color: '#00FF88', opacity: '0.2', speed: '1.5' },
    { x: '250', y1: '0', y2: '600', color: '#FFFF00', opacity: '0.15', speed: '0.8' }
  ];

  dataStreams.forEach(stream => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', stream.x);
    line.setAttribute('y1', stream.y1);
    line.setAttribute('x2', stream.x);
    line.setAttribute('y2', stream.y2);
    line.setAttribute('stroke', stream.color);
    line.setAttribute('stroke-width', '1');
    line.setAttribute('opacity', stream.opacity);
    line.setAttribute('stroke-dasharray', '10,20');
    line.setAttribute('filter', 'url(#neonGlow)');
    svg.appendChild(line);
  });

  // Add corner brackets for tech feel
  const brackets = [
    { x1: '50', y1: '50', x2: '80', y2: '50', x3: '50', y3: '80', color: '#00FFFF' },
    { x1: '350', y1: '50', x2: '320', y2: '50', x3: '350', y3: '80', color: '#00FF88' },
    { x1: '350', y1: '550', x2: '320', y2: '550', x3: '350', y3: '520', color: '#00FFFF' }
  ];

  brackets.forEach(bracket => {
    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    path1.setAttribute('x1', bracket.x1);
    path1.setAttribute('y1', bracket.y1);
    path1.setAttribute('x2', bracket.x2);
    path1.setAttribute('y2', bracket.y2);
    path1.setAttribute('stroke', bracket.color);
    path1.setAttribute('stroke-width', '2');
    path1.setAttribute('opacity', '0.6');
    path1.setAttribute('filter', 'url(#neonGlow)');
    svg.appendChild(path1);

    const path2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    path2.setAttribute('x1', bracket.x1);
    path2.setAttribute('y1', bracket.y1);
    path2.setAttribute('x2', bracket.x3);
    path2.setAttribute('y2', bracket.y3);
    path2.setAttribute('stroke', bracket.color);
    path2.setAttribute('stroke-width', '2');
    path2.setAttribute('opacity', '0.6');
    path2.setAttribute('filter', 'url(#neonGlow)');
    svg.appendChild(path2);
  });
}

// Update Canvas Background
function updateCanvasBackground() {
  const canvasBg = document.querySelector('.canvas-bg');
  const canvasArea = document.querySelector('.canvas-area');
  if (state.style === 'neon') {
    canvasBg.classList.add('neon');
    if (canvasArea) {
      canvasArea.classList.add('neon');
    }
  } else {
    canvasBg.classList.remove('neon');
    if (canvasArea) {
      canvasArea.classList.remove('neon');
    }
  }
}

// Snow Canvas Animation
let snowParticles = [];

// Decoration Management
const typeNames = {
  star: '星星',
  ornament: '装饰球',
  gift: '礼物',
  light: '彩灯',
  candy: '糖果'
};

function addDecoration(type, color) {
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

function removeDecoration(id) {
  state.decorations = state.decorations.filter(d => d.id !== id);
  renderDecorations();
  showToast('装饰已移除', 'info');
}

function clearDecorations() {
  state.decorations = [];
  renderDecorations();
  showToast('所有装饰已清空', 'info');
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

    // Drag functionality
    makeDraggable(item, dec.id);
    layer.appendChild(item);
  });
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

    const dec = state.decorations.find(d => d.id === id);
    if (dec) {
      dec.position.x = newX;
      dec.position.y = newY;
    }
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

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Style buttons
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

  // Set initial style
  document.querySelector('.style-btn[data-style="classic"]').classList.add('active');

  // Effect buttons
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

  // Decoration buttons
  document.querySelectorAll('.decoration-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      const color = btn.dataset.color;
      addDecoration(type, color);
    });
  });

  // Clear button
  document.querySelector('.clear-btn').addEventListener('click', () => {
    clearDecorations();
  });

  // Initialize
  initAudio();
  drawTree();
  updateCanvasBackground();

  // Initialize snow canvas
  const canvas = document.getElementById('snow-canvas');
  if (canvas) {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth || 400;
    canvas.height = container.clientHeight || 600;
  }
});

// Snow Animation Control
let snowAnimationFrame = null;

function startSnowAnimation() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const container = canvas.parentElement;

  function resize() {
    canvas.width = container.clientWidth || 400;
    canvas.height = container.clientHeight || 600;
  }
  resize();

  // Initialize particles if needed
  if (snowParticles.length === 0) {
    const maxParticles = 100;
    for (let i = 0; i < maxParticles; i++) {
      snowParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        d: Math.random() * maxParticles
      });
    }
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

function stopSnowAnimation() {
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
