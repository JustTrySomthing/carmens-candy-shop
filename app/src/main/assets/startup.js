'use strict';

const splash = document.getElementById('splash');
const splashImage = document.getElementById('splash-image');
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');
const shortIntro = () => lessMotion.matches || document.documentElement.hasAttribute('data-quiet-motion');
let splashLeaving = false;
let splashArtReadyAt;
let splashTimer;
const shop = document.querySelector('.layout');
shop.inert = true;

function revealShop() {
  if (splashLeaving) return;
  splashLeaving = true;
  splash.classList.add('is-leaving');
  setTimeout(() => {
    splash.hidden = true;
    shop.inert = false;
    document.dispatchEvent(new Event('shop-ready'));
  }, shortIntro() ? 0 : 340);
}

function scheduleShopReveal() {
  if (splashLeaving || splashTimer !== undefined || splashArtReadyAt === undefined || document.readyState !== 'complete') return;
  const hold = shortIntro() ? 1600 : 2450;
  splashTimer = setTimeout(revealShop, Math.max(0, hold - (performance.now() - splashArtReadyAt)));
}

function showSplashArt(loaded) {
  if (splashLeaving || splashArtReadyAt !== undefined) return;
  splash.classList.add(loaded ? 'has-logo' : 'image-failed');
  splashArtReadyAt = performance.now();
  scheduleShopReveal();
}

function decodeSplashArt() {
  if (!splashImage.naturalWidth) {
    showSplashArt(false);
    return;
  }
  if (splashImage.decode) splashImage.decode().then(() => showSplashArt(true), () => showSplashArt(false));
  else showSplashArt(true);
}

splashImage.addEventListener('load', decodeSplashArt, { once: true });
splashImage.addEventListener('error', () => showSplashArt(false), { once: true });
if (splashImage.complete) decodeSplashArt();
window.addEventListener('load', scheduleShopReveal, { once: true });
setTimeout(() => {
  if (splashTimer === undefined) revealShop();
}, 4800);

// Size the square board to the space left after the game controls.
const boardSlot = document.getElementById('board-slot');
const boardFit = new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  boardSlot.style.setProperty('--board-size', Math.floor(Math.min(width, height)) + 'px');
});
boardFit.observe(boardSlot);
