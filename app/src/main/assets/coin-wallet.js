'use strict';

function candyCoin() {
  const coin = document.createElement('span');
  coin.className = 'candy-coin';
  coin.setAttribute('aria-hidden', 'true');
  return coin;
}

function makeCoinWallet(container, {open, read, sound, motion}) {
  const wallet = document.createElement(open ? 'button' : 'span');
  wallet.className = 'coin-wallet';
  if (open) {
    wallet.type = 'button';
    wallet.setAttribute('aria-haspopup', 'dialog');
    wallet.addEventListener('click', open);
  }
  const token = candyCoin();
  const number = document.createElement('span');
  const pending = document.createElement('span');
  pending.className = 'coin-pending';
  wallet.append(token, number, pending);
  if (open) {
    const cart = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    cart.setAttribute('viewBox', '0 0 24 24');
    cart.setAttribute('aria-hidden', 'true');
    const art = document.createElementNS(cart.namespaceURI, 'path');
    art.setAttribute('d', 'M3 4h2l2.5 11h11L21 7H6m4 12h.02m7 0h.02');
    cart.append(art);
    wallet.append(cart);
  }
  container.replaceChildren(wallet);

  let displayBalance = 0;
  let displayPending = 0;
  let countFrame;

  function paint(balance, collecting) {
    displayBalance = balance;
    displayPending = collecting;
    number.textContent = balance.toLocaleString();
    pending.textContent = collecting ? '+' + collecting : '';
  }

  function refresh(animate = false) {
    const snapshot = read();
    const {balance, collecting = 0} = snapshot;
    pending.hidden = snapshot.collecting === undefined;
    cancelAnimationFrame(countFrame);
    if (!animate || (balance === displayBalance && collecting === displayPending)) {
      paint(balance, collecting);
    } else {
      const startBalance = displayBalance, startPending = displayPending, start = performance.now();
      function step(now) {
        const fraction = Math.min(1, (now - start) / 230);
        const ease = 1 - (1 - fraction) ** 2;
        paint(Math.round(startBalance + (balance - startBalance) * ease),
          Math.round(startPending + (collecting - startPending) * ease));
        if (fraction < 1) countFrame = requestAnimationFrame(step);
      }
      countFrame = requestAnimationFrame(step);
    }
    wallet.setAttribute('aria-label', (open ? 'Open Candy Shop. ' : '') + balance + ' coins' +
      (collecting ? ', ' + collecting + ' to bank when you win' : ''));
  }

  function collect(origins, {fanfare = false} = {}) {
    if (!motion() || !wallet.getClientRects().length || !origins.length) {
      refresh();
      sound?.(fanfare);
      return;
    }
    const destination = token.getBoundingClientRect();
    const x = destination.left + destination.width / 2;
    const y = destination.top + destination.height / 2;
    const flights = origins.slice(0, 5).map((origin, index) => {
      const fromX = origin.left + origin.width / 2, fromY = origin.top + origin.height / 2;
      const dx = x - fromX, dy = y - fromY;
      const bend = (index % 2 ? -1 : 1) * (32 + 6 * index);
      const coin = candyCoin();
      coin.classList.add('coin-flight');
      Object.assign(coin.style, {left: fromX + 'px', top: fromY + 'px'});
      (wallet.closest('dialog[open]') || document.body).append(coin);
      const animation = coin.animate([
        {transform:'translate(-50%,-50%) scale(.65)', opacity:0},
        {transform:`translate(calc(-50% + ${bend * .55}px),calc(-50% + 10px)) rotate(-30deg) scale(1.14)`, opacity:1, offset:.19},
        {transform:`translate(calc(-50% + ${dx * .60 + bend}px),calc(-50% + ${dy * .56 - 16}px)) rotate(19deg) scale(.9)`, opacity:1, offset:.65},
        {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(0) scale(.48)`, opacity:.75}
      ], {duration:475, delay:index * 55, easing:'ease-in-out', fill:'both'});
      return animation.finished.catch(() => {}).then(() => coin.remove());
    });
    Promise.all(flights).then(() => {
      if (!wallet.isConnected) return;
      refresh(true);
      if (!wallet.getClientRects().length) return;
      sound?.(fanfare);
      for (let i = 0; i < 5; i++) {
        const spark = document.createElement('i');
        spark.className = 'coin-spark';
        token.append(spark);
        const angle = Math.PI * (i * .38 + .2);
        spark.animate([
          {translate:'0 0', scale:.5, opacity:0},
          {opacity:1, offset:.2},
          {translate:`${Math.cos(angle)*22}px ${Math.sin(angle)*19}px`, scale:.2, opacity:0}
        ], {duration:310, easing:'ease-out'}).finished.catch(() => {}).then(() => spark.remove());
      }
      token.animate([{scale:1},{scale:1.2,offset:.32},{scale:1}], {duration:240, easing:'ease-out'});
      wallet.animate([{boxShadow:'0 0 0 0 #a7e2a700'},{boxShadow:'0 0 0 3px #b9ef9c81',offset:.25},
        {boxShadow:'0 0 0 8px #a7e2a700'}], {duration:380, easing:'ease-out'});
    });
  }

  refresh();
  return {refresh, collect};
}
