'use strict';

function candyCoin() {
  const coin = document.createElement('span');
  coin.className = 'candy-coin';
  coin.setAttribute('aria-hidden', 'true');
  return coin;
}

function makeCoinWallet(container, {open, read, sound, motion, label, countDuration = 230, showcase = false}) {
  const wallet = document.createElement(open ? 'button' : 'span');
  wallet.className = 'coin-wallet';
  if (open) {
    wallet.type = 'button';
    wallet.setAttribute('aria-haspopup', 'dialog');
    wallet.addEventListener('click', open);
  }
  const token = candyCoin();
  const number = document.createElement('span');
  wallet.append(token, number);
  if (label) {
    const caption = document.createElement('span');
    caption.className = 'coin-wallet-caption';
    caption.textContent = label;
    wallet.append(caption);
  } else if (open) {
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
  let countFrame;

  function paint(balance) {
    displayBalance = balance;
    number.textContent = balance.toLocaleString();
  }

  function refresh(animate = false) {
    const {balance} = read();
    cancelAnimationFrame(countFrame);
    if (!animate || balance === displayBalance) {
      paint(balance);
    } else {
      const from = displayBalance, start = performance.now();
      function step(now) {
        const fraction = Math.min(1, (now - start) / countDuration);
        const ease = 1 - (1 - fraction) ** 2;
        paint(Math.round(from + (balance - from) * ease));
        if (fraction < 1) countFrame = requestAnimationFrame(step);
      }
      countFrame = requestAnimationFrame(step);
    }
    wallet.setAttribute('aria-label', (open ? 'Open Candy Shop. ' : '') + balance + ' coins');
  }

  function collect(origins, {fanfare = false, fromBalance, amount} = {}) {
    if (fromBalance !== undefined && motion()) {
      cancelAnimationFrame(countFrame);
      paint(fromBalance);
    }
    if (!motion() || !wallet.getClientRects().length || !origins.length) {
      refresh();
      sound?.(fanfare);
      return Promise.resolve();
    }
    const destination = token.getBoundingClientRect();
    const x = destination.left + destination.width / 2;
    const y = destination.top + destination.height / 2;
    const layer = wallet.closest('dialog[open]') || document.body;
    const flights = origins.slice(0, showcase ? 6 : 5).map((origin, index) => {
      const fromX = origin.left + origin.width / 2, fromY = origin.top + origin.height / 2;
      const dx = x - fromX, dy = y - fromY;
      const side = index % 2 ? -1 : 1;
      const bend = side * (32 + 6 * index);
      const coin = candyCoin();
      coin.classList.add('coin-flight');
      Object.assign(coin.style, {left: fromX + 'px', top: fromY + 'px'});
      layer.append(coin);
      const delay = (origin.delay ?? 0) + index * (showcase ? 90 : 55);
      const duration = showcase ? 870 : 475;
      let frames;
      if (showcase) {
        coin.classList.add('coin-flight-featured');
        const lift = Math.min(61, Math.max(18, fromY - 22));
        const towardX = Math.max(23, Math.min(window.innerWidth - 23, fromX + bend * .75)) - fromX;
        const trailX = Math.max(16, Math.min(window.innerWidth - 16, fromX + dx * .55 + bend)) - fromX;
        const trailY = Math.max(16, fromY + dy * .57 - 28) - fromY;
        frames = [
          {transform:'translate(-50%,-50%) scale(.45)',opacity:0},
          {offset:.22, transform:`translate(calc(-50% + ${towardX * .6}px),calc(-50% - ${lift * .52}px)) perspective(120px) rotateY(${side * 110}deg) scale(1.27)`,opacity:1},
          {offset:.46, transform:`translate(calc(-50% + ${towardX}px),calc(-50% - ${lift}px)) perspective(120px) rotateY(${side * 360}deg) rotate(${side * 13}deg) scale(1.64)`,opacity:1},
          {offset:.75, transform:`translate(calc(-50% + ${trailX}px),calc(-50% + ${trailY}px)) perspective(120px) rotateY(${side * 575}deg) scale(.92)`,opacity:1},
          {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) perspective(120px) rotateY(${side * 720}deg) scale(.36)`,opacity:.85}
        ];
        for (const [i, [px, py, at]] of [
          [fromX, fromY, 0], [fromX + towardX, fromY - lift, .45], [fromX + trailX, fromY + trailY, .73]
        ].entries()) {
          for (let j = 0; j < 3; j++) {
            const spark = document.createElement('i');
            spark.className = 'coin-flight-glint';
            spark.setAttribute('aria-hidden', 'true');
            Object.assign(spark.style, {left: px + 'px', top: py + 'px'});
            layer.append(spark);
            spark.animate([
              {transform:'translate(-50%,-50%) scale(.3)',opacity:0},
              {offset:.24,opacity:1},
              {transform:`translate(calc(-50% + ${(j - 1) * 14 + side * 4}px),calc(-50% + ${(i === 0 ? -1 : 1) * (8 + j * 5)}px)) rotate(${45 + j * 30}deg) scale(.2)`,opacity:0}
            ], {duration:410,delay:delay + duration * at + j * 32,easing:'ease-out',fill:'both'})
              .finished.catch(() => {}).then(() => spark.remove());
          }
        }
      } else {
        frames = [
          {transform:'translate(-50%,-50%) scale(.65)',opacity:0},
          {transform:`translate(calc(-50% + ${bend * .55}px),calc(-50% + 10px)) rotate(-30deg) scale(1.14)`,opacity:1,offset:.19},
          {transform:`translate(calc(-50% + ${dx * .60 + bend}px),calc(-50% + ${dy * .56 - 16}px)) rotate(19deg) scale(.9)`,opacity:1,offset:.65},
          {transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(0) scale(.48)`,opacity:.75}
        ];
      }
      return coin.animate(frames, {duration,delay,easing:showcase ? 'linear' : 'ease-in-out',fill:'both'})
        .finished.catch(() => {}).then(() => coin.remove());
    });
    return Promise.all(flights).then(() => {
      if (!wallet.isConnected) return;
      refresh(true);
      if (!wallet.getClientRects().length) return;
      sound?.(fanfare);
      const sparks = showcase ? 12 : 5;
      for (let i = 0; i < sparks; i++) {
        const spark = document.createElement('i');
        spark.className = showcase ? 'coin-spark coin-spark-gold' : 'coin-spark';
        token.append(spark);
        const angle = Math.PI * (i * 2 / sparks + .2);
        const reach = showcase ? 29 + (i % 3) * 5 : 22;
        spark.animate([
          {translate:'0 0',scale:.5,opacity:0},
          {opacity:1,offset:.2},
          {translate:`${Math.cos(angle)*reach}px ${Math.sin(angle)*reach*.8}px`,scale:.2,opacity:0}
        ], {duration:showcase ? 580 : 310,easing:'ease-out'}).finished.catch(() => {}).then(() => spark.remove());
      }
      if (showcase && amount > 0) {
        const credit = document.createElement('span');
        credit.className = 'coin-gain';
        credit.textContent = '+' + amount.toLocaleString();
        credit.setAttribute('aria-hidden', 'true');
        Object.assign(credit.style, {left:x + 12 + 'px',top:y - 15 + 'px'});
        layer.append(credit);
        credit.animate([
          {translate:'0 8px',scale:.8,opacity:0},
          {offset:.22,translate:'0 -3px',scale:1.08,opacity:1},
          {offset:.64,translate:'0 -7px',scale:1,opacity:1},
          {translate:'0 -17px',scale:.96,opacity:0}
        ], {duration:820,easing:'ease-out'}).finished.catch(() => {}).then(() => credit.remove());
      }
      token.animate([{scale:1},{scale:showcase ? 1.36 : 1.2,offset:.32},{scale:1}], {duration:showcase ? 420 : 240,easing:'ease-out'});
      const halo = showcase ? '255, 210, 115' : '185, 239, 156';
      wallet.animate([
        {boxShadow:`0 0 0 0 rgba(${halo}, 0)`},
        {offset:.25,boxShadow:`0 0 0 3px rgba(${halo}, .50)`},
        {boxShadow:`0 0 0 9px rgba(${halo}, 0)`}
      ], {duration:showcase ? 540 : 380,easing:'ease-out'});
    });
  }

  refresh();
  return {refresh, collect};
}
