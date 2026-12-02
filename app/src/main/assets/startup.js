'use strict';

const splash = document.getElementById('splash');
const splashImage = document.getElementById('splash-image');
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');
const splashStarted = performance.now();
const shortIntro = () => lessMotion.matches || document.documentElement.hasAttribute('data-quiet-motion');
let splashLeaving = false;
const shopPanels = document.querySelectorAll('.site-header, .layout');
shopPanels.forEach(panel => { panel.inert = true; });

function revealShop() {
  if (splashLeaving) return;
  splashLeaving = true;
  splash.classList.add('is-leaving');
  setTimeout(() => {
    splash.hidden = true;
    shopPanels.forEach(panel => { panel.inert = false; });
    document.dispatchEvent(new Event('shop-ready'));
  }, shortIntro() ? 0 : 340);
}

function setSplashImage() {
  splash.classList.toggle('has-logo', splashImage.complete && splashImage.naturalWidth > 0);
}

splashImage.addEventListener('load', setSplashImage);
setSplashImage();
window.addEventListener('load', () => {
  const hold = shortIntro() ? 100 : 1620;
  setTimeout(revealShop, Math.max(0, hold - (performance.now() - splashStarted)));
}, { once: true });
setTimeout(revealShop, 3200);

// Size the square board to the space left after the game controls.
const boardSlot = document.getElementById('board-slot');
const boardFit = new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  boardSlot.style.setProperty('--board-size', Math.floor(Math.min(width, height)) + 'px');
});
boardFit.observe(boardSlot);
