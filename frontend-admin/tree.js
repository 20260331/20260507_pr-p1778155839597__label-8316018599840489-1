import state from './state.js';

function drawClassicTree(svg) {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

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

  const trunk = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  trunk.setAttribute('x', '180');
  trunk.setAttribute('y', '500');
  trunk.setAttribute('width', '40');
  trunk.setAttribute('height', '60');
  trunk.setAttribute('fill', '#5D4037');
  svg.appendChild(trunk);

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

  const bgGrid = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bgGrid.setAttribute('x', '0');
  bgGrid.setAttribute('y', '0');
  bgGrid.setAttribute('width', '400');
  bgGrid.setAttribute('height', '600');
  bgGrid.setAttribute('fill', 'url(#cyberGrid)');
  bgGrid.setAttribute('opacity', '0.3');
  svg.appendChild(bgGrid);

  const trunkFill = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  trunkFill.setAttribute('x', '190');
  trunkFill.setAttribute('y', '500');
  trunkFill.setAttribute('width', '20');
  trunkFill.setAttribute('height', '60');
  trunkFill.setAttribute('rx', '2');
  trunkFill.setAttribute('fill', 'rgba(0, 255, 255, 0.3)');
  trunkFill.setAttribute('filter', 'url(#neonGlow)');
  svg.appendChild(trunkFill);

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

  const paths = [
    { d: 'M200 100 L300 250 L100 250 Z', stroke: '#00FFFF', strokeWidth: '3.5', fill: 'rgba(0, 255, 255, 0.5)' },
    { d: 'M200 200 L320 380 L80 380 Z', stroke: '#00FF88', strokeWidth: '3.5', fill: 'rgba(0, 255, 136, 0.5)' },
    { d: 'M200 330 L340 520 L60 520 Z', stroke: '#FFFF00', strokeWidth: '3.5', fill: 'rgba(255, 255, 0, 0.5)' }
  ];

  paths.forEach((pathData, index) => {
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

    if (!state.lightsActive) {
      const innerLines = [];
      if (index === 0) {
        innerLines.push(
          { d: 'M200 120 L250 200 L150 200 Z', fill: 'rgba(0, 255, 255, 0.25)', stroke: '#00FFFF', opacity: '0.6' },
          { d: 'M200 140 L230 180 L170 180 Z', fill: 'rgba(0, 255, 255, 0.2)', stroke: '#00FFFF', opacity: '0.5' },
          { d: 'M200 160 L220 170 L180 170 Z', fill: 'rgba(0, 255, 255, 0.15)', stroke: '#00FFFF', opacity: '0.4' },
          { d: 'M200 100 L200 250 L200 100 Z', fill: 'none', stroke: '#00FFFF', opacity: '0.3', strokeWidth: '1' }
        );
      } else if (index === 1) {
        innerLines.push(
          { d: 'M200 220 L280 320 L120 320 Z', fill: 'rgba(0, 255, 136, 0.25)', stroke: '#00FF88', opacity: '0.6' },
          { d: 'M200 260 L260 360 L140 360 Z', fill: 'rgba(0, 255, 136, 0.2)', stroke: '#00FF88', opacity: '0.5' },
          { d: 'M200 300 L240 340 L160 340 Z', fill: 'rgba(0, 255, 136, 0.15)', stroke: '#00FF88', opacity: '0.4' },
          { d: 'M200 200 L200 380 L200 200 Z', fill: 'none', stroke: '#00FF88', opacity: '0.3', strokeWidth: '1' }
        );
      } else {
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

export function drawTree() {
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

export function updateCanvasBackground() {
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
