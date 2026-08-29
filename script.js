const body = document.body;
const viewerShell = document.getElementById('viewerShell');
const watchStage = document.getElementById('watchStage');
const variants = document.querySelectorAll('.variant');

let rotation = -18;
let scale = 1;
let dragging = false;
let dragStartX = 0;
let startRotation = 0;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function updateViewerTransform() {
  watchStage.style.setProperty('--viewer-rotate', `${rotation}deg`);
  watchStage.style.setProperty('--viewer-scale', scale.toFixed(2));
}

function applyTheme(theme) {
  body.dataset.theme = theme;

  variants.forEach((btn) => {
    const isActive = btn.dataset.theme === theme;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function startDrag(event) {
  dragging = true;
  dragStartX = event.clientX;
  startRotation = rotation;
  watchStage.classList.add('is-dragging');
}

function stopDrag() {
  dragging = false;
  watchStage.classList.remove('is-dragging');
}

viewerShell.addEventListener('pointerdown', (event) => {
  startDrag(event);
  viewerShell.setPointerCapture(event.pointerId);
});

viewerShell.addEventListener('pointermove', (event) => {
  if (!dragging) {
    return;
  }

  const delta = (event.clientX - dragStartX) * 0.75;
  rotation = clamp(startRotation + delta, -180, 180);
  updateViewerTransform();
});

viewerShell.addEventListener('pointerup', stopDrag);
viewerShell.addEventListener('pointerleave', stopDrag);
viewerShell.addEventListener('pointercancel', stopDrag);

viewerShell.addEventListener(
  'wheel',
  (event) => {
    event.preventDefault();
    const delta = event.deltaY < 0 ? 0.08 : -0.08;
    scale = clamp(scale + delta, 0.85, 1.35);
    updateViewerTransform();
  },
  { passive: false }
);

variants.forEach((button) => {
  button.addEventListener('click', () => {
    applyTheme(button.dataset.theme);
  });
});

applyTheme('midnight');
updateViewerTransform();
