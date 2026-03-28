const cube = document.getElementById('cube');
let isDragging = false;
let startX, startY;
let currentX = 0;
let currentY = 0;

// Button Rotation Logic
function rotateTo(face) {
  cube.style.transition = "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  switch (face) {
    case 'front':  currentX = 0;   currentY = 0;   break;
    case 'back':   currentX = 0;   currentY = 180; break;
    case 'right':  currentX = 0;   currentY = -90; break;
    case 'left':   currentX = 0;   currentY = 90;  break;
    case 'top':    currentX = -90; currentY = 0;   break;
    case 'bottom': currentX = 90;  currentY = 0;   break;
  }
  updateCube();
}

// Drag/Touch Handlers
const startAction = (e) => {
  isDragging = true;
  cube.style.transition = "none";
  startX = e.pageX || (e.touches ? e.touches[0].pageX : 0);
  startY = e.pageY || (e.touches ? e.touches[0].pageY : 0);
};

const moveAction = (e) => {
  if (!isDragging) return;
  const x = e.pageX || (e.touches ? e.touches[0].pageX : 0);
  const y = e.pageY || (e.touches ? e.touches[0].pageY : 0);
  
  currentY += (x - startX) * 0.5;
  currentX -= (y - startY) * 0.5;

  updateCube();
  startX = x;
  startY = y;
};

const endAction = () => isDragging = false;

document.addEventListener('mousedown', startAction);
document.addEventListener('touchstart', startAction);
document.addEventListener('mousemove', moveAction);
document.addEventListener('touchmove', moveAction);
document.addEventListener('mouseup', endAction);
document.addEventListener('touchend', endAction);

function updateCube() {
  cube.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
}

// Background Particles
function createParticles() {
  const body = document.querySelector('body');
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: 2px;
      height: 2px;
      background: rgba(255, 255, 255, 0.1);
      top: ${Math.random() * 100}vh;
      left: ${Math.random() * 100}vw;
      border-radius: 50%;
      pointer-events: none;
    `;
    body.appendChild(p);
  }
}
createParticles();
