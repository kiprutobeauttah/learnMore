// Mind Map Generator
class MindMap {
constructor(containerId, data) {
this.container = document.getElementById(containerId);
this.data = data;
this.nodes = [];
this.connections = [];
this.init();
}

init() {
this.createNodes(this.data, null, 0, 0, 0);
this.drawConnections();
this.makeInteractive();
}

createNodes(node, parent, level, index, totalSiblings) {
const nodeEl = document.createElement('div');
nodeEl.className = `mindmap-node level-${level}`;
if (level === 0) nodeEl.classList.add('root');
nodeEl.textContent = node.title;
nodeEl.dataset.id = node.id;

// Position calculation
const centerX = this.container.offsetWidth / 2;
const centerY = this.container.offsetHeight / 2;
let x, y;

if (level === 0) {
x = centerX - 75;
y = centerY - 25;
} else {
const angle = (index / totalSiblings) * 2 * Math.PI;
const radius = 150 + (level * 100);
x = centerX + Math.cos(angle) * radius - 75;
y = centerY + Math.sin(angle) * radius - 25;
}

nodeEl.style.left = x + 'px';
nodeEl.style.top = y + 'px';

this.container.appendChild(nodeEl);
this.nodes.push({ el: nodeEl, data: node, parent: parent, x: x + 75, y: y + 25 });

// Create child nodes
if (node.children) {
node.children.forEach((child, idx) => {
this.createNodes(child, nodeEl, level + 1, idx, node.children.length);
});
}
}

drawConnections() {
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.style.position = 'absolute';
svg.style.top = '0';
svg.style.left = '0';
svg.style.width = '100%';
svg.style.height = '100%';
svg.style.pointerEvents = 'none';
svg.style.zIndex = '0';

this.nodes.forEach(node => {
if (node.parent) {
const parentNode = this.nodes.find(n => n.el === node.parent);
if (parentNode) {
const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
line.setAttribute('x1', parentNode.x);
line.setAttribute('y1', parentNode.y);
line.setAttribute('x2', node.x);
line.setAttribute('y2', node.y);
line.setAttribute('stroke', '#cbd5e1');
line.setAttribute('stroke-width', '2');
svg.appendChild(line);
}
}
});

this.container.insertBefore(svg, this.container.firstChild);
}

makeInteractive() {
this.nodes.forEach(node => {
node.el.addEventListener('click', () => {
this.showNodeDetails(node.data);
});

// Make draggable
let isDragging = false;
let startX, startY, initialX, initialY;

node.el.addEventListener('mousedown', (e) => {
isDragging = true;
startX = e.clientX;
startY = e.clientY;
initialX = node.el.offsetLeft;
initialY = node.el.offsetTop;
node.el.style.zIndex = '1000';
});

document.addEventListener('mousemove', (e) => {
if (isDragging) {
const dx = e.clientX - startX;
const dy = e.clientY - startY;
node.el.style.left = (initialX + dx) + 'px';
node.el.style.top = (initialY + dy) + 'px';
}
});

document.addEventListener('mouseup', () => {
if (isDragging) {
isDragging = false;
node.el.style.zIndex = '1';
}
});
});
}

showNodeDetails(data) {
alert(`${data.title}\n\n${data.description || 'Click to learn more about this topic.'}`);
}
}

// Initialize mind map
function initMindMap(containerId, data) {
return new MindMap(containerId, data);
}
