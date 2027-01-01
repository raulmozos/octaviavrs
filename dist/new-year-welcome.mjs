const newYearDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
if (newYearDate === '2027-01-01') {
  const storageKey = 'octavia-new-year-2027-welcome-shown';
  let alreadyShown = false;
  try { alreadyShown = sessionStorage.getItem(storageKey) === '1'; } catch {}
  if (!alreadyShown) {
    try { sessionStorage.setItem(storageKey, '1'); } catch {}
    const dialog = document.createElement('dialog');
    dialog.className = 'new-year-welcome';
    dialog.setAttribute('aria-labelledby', 'new-year-welcome-title');
    dialog.innerHTML = `
      <div class="new-year-welcome__card">
        <button class="new-year-welcome__close" type="button" aria-label="Cerrar">×</button>
        <p class="new-year-welcome__eyebrow">CLUB OCTAVIA VRS CATALUNYA</p>
        <div class="new-year-welcome__toast" aria-hidden="true">
          <span class="new-year-welcome__spark new-year-welcome__spark--one">✦</span>
          <span class="new-year-welcome__spark new-year-welcome__spark--two">✦</span>
          <svg viewBox="0 0 260 210" role="img" aria-label="Dos copas de cava brindando">
            <defs>
              <linearGradient id="cavaGlass" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#b8c0c6"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#77818a"/></linearGradient>
              <linearGradient id="cavaDrink" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffe7a0"/><stop offset="1" stop-color="#cb8a24"/></linearGradient>
              <filter id="cavaGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <g class="new-year-welcome__flute new-year-welcome__flute--left" filter="url(#cavaGlow)">
              <path d="M45 31h63l-8 62c-2 17-11 27-23 32v33h23v10H55v-10h22v-33c-12-5-21-15-23-32z" fill="#121619" fill-opacity=".72" stroke="url(#cavaGlass)" stroke-width="4" stroke-linejoin="round"/>
              <path d="M53 74h47l-3 20c-2 14-9 22-21 26-11-4-19-12-21-26z" fill="url(#cavaDrink)" fill-opacity=".88"/>
              <circle cx="69" cy="89" r="2.4" fill="#fff9d8"/><circle cx="84" cy="101" r="2" fill="#fff9d8"/><circle cx="91" cy="84" r="1.8" fill="#fff9d8"/>
              <path d="M49 172h55" stroke="url(#cavaGlass)" stroke-width="5" stroke-linecap="round"/>
            </g>
            <g class="new-year-welcome__flute new-year-welcome__flute--right" filter="url(#cavaGlow)">
              <path d="M152 31h63l-8 62c-2 17-11 27-23 32v33h23v10h-45v-10h22v-33c-12-5-21-15-23-32z" fill="#121619" fill-opacity=".72" stroke="url(#cavaGlass)" stroke-width="4" stroke-linejoin="round"/>
              <path d="M160 74h47l-3 20c-2 14-9 22-21 26-11-4-19-12-21-26z" fill="url(#cavaDrink)" fill-opacity=".88"/>
              <circle cx="176" cy="89" r="2.4" fill="#fff9d8"/><circle cx="191" cy="101" r="2" fill="#fff9d8"/><circle cx="198" cy="84" r="1.8" fill="#fff9d8"/>
              <path d="M156 172h55" stroke="url(#cavaGlass)" stroke-width="5" stroke-linecap="round"/>
            </g>
            <path d="M113 74l18-11 18 11-18 10z" fill="#f3d37d" stroke="#fff1ba" stroke-width="3"/>
            <g fill="#e72937"><circle cx="31" cy="61" r="4"/><circle cx="231" cy="67" r="4"/><circle cx="129" cy="24" r="3"/></g>
            <g fill="#7cf25a"><path d="M27 109l7-7 7 7-7 7z"/><path d="M222 119l7-7 7 7-7 7z"/></g>
          </svg>
        </div>
        <div class="new-year-welcome__message">
          <p class="new-year-welcome__kicker">BRINDEMOS POR TODO LO QUE VIENE</p>
          <h1 id="new-year-welcome-title">¡Feliz Año Nuevo <span>2027</span>!</h1>
          <p>Que este año nos regale muchas rutas, buenos momentos y kilómetros compartidos.</p>
        </div>
        <button class="new-year-welcome__enter" type="button">Entrar en la web <span aria-hidden="true">↗</span></button>
      </div>`;
    document.body.append(dialog);
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    const close = () => dialog.close();
    dialog.querySelector('.new-year-welcome__close').addEventListener('click', close);
    dialog.querySelector('.new-year-welcome__enter').addEventListener('click', close);
    dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
    const style = document.createElement('style');
    style.textContent = `
      .new-year-welcome{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:24px;border:0;background:radial-gradient(ellipse at 50% 38%,#25313b 0,#101214 52%,#050607 100%);color:#f7f7f5;overflow:auto;opacity:0;transition:opacity .28s ease}
      .new-year-welcome[open]{display:grid;place-items:center;opacity:1}
      .new-year-welcome::backdrop{background:#000c;backdrop-filter:blur(8px)}
      .new-year-welcome__card{position:relative;width:min(620px,100%);min-height:min(700px,calc(100dvh - 48px));display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:clamp(28px,6vw,64px) clamp(20px,5vw,54px);border:1px solid #e52a39;border-radius:26px;background:linear-gradient(145deg,#15181d,#090a0d 64%,#17191b);box-shadow:0 0 0 1px #fb445044,inset 0 0 32px #0008,0 0 42px #f0213a44}
      .new-year-welcome__card:before,.new-year-welcome__card:after{content:"";position:absolute;left:8%;right:8%;height:2px;background:linear-gradient(90deg,transparent,#f3263a,transparent);box-shadow:0 0 13px #fa203f;pointer-events:none}
      .new-year-welcome__card:before{top:12px}.new-year-welcome__card:after{bottom:12px}
      .new-year-welcome__close{position:absolute;right:17px;top:15px;width:42px;height:42px;border:1px solid #68717b;border-radius:50%;background:#171a1f;color:#fff;font-size:30px;line-height:1;cursor:pointer}
      .new-year-welcome__eyebrow{margin:0;color:#d8dce0;font:700 11px/1.5 system-ui,sans-serif;letter-spacing:.2em}
      .new-year-welcome__toast{position:relative;width:min(270px,75vw);margin:28px auto 16px}
      .new-year-welcome__toast svg{display:block;width:100%;height:auto;overflow:visible}
      .new-year-welcome__flute{transform-box:fill-box;transform-origin:center bottom}
      .new-year-welcome__flute--left{animation:new-year-left 1.15s cubic-bezier(.2,.8,.2,1) .18s both}
      .new-year-welcome__flute--right{animation:new-year-right 1.15s cubic-bezier(.2,.8,.2,1) .18s both}
      @keyframes new-year-left{0%{transform:translateX(-22px) rotate(-13deg)}70%{transform:translateX(11px) rotate(5deg)}100%{transform:translateX(8px) rotate(4deg)}}
      @keyframes new-year-right{0%{transform:translateX(22px) rotate(13deg)}70%{transform:translateX(-11px) rotate(-5deg)}100%{transform:translateX(-8px) rotate(-4deg)}}
      .new-year-welcome__spark{position:absolute;color:#f1d27a;font-size:28px;text-shadow:0 0 14px #ffe39a;opacity:0;animation:new-year-spark .7s ease 1.05s both}
      .new-year-welcome__spark--one{left:10%;top:13%}.new-year-welcome__spark--two{right:10%;top:22%;animation-delay:1.16s}
      @keyframes new-year-spark{to{opacity:1;transform:scale(1.15) rotate(18deg)}}
      .new-year-welcome__message{opacity:0;transform:translateY(14px);transition:opacity .65s ease,transform .65s ease}
      .new-year-welcome__message.is-visible{opacity:1;transform:translateY(0)}
      .new-year-welcome__kicker{margin:0 0 10px;color:#a8b0b8;font:700 10px/1.4 system-ui,sans-serif;letter-spacing:.16em}
      .new-year-welcome__message h1{margin:0;color:#fff;font:800 clamp(30px,7vw,54px)/1.07 system-ui,sans-serif;letter-spacing:-.04em;text-shadow:0 3px 22px #ef243b55}
      .new-year-welcome__message h1 span{display:inline-block;color:#ef2839}
      .new-year-welcome__message>p:last-child{max-width:430px;margin:15px auto 0;color:#d4d7da;font:500 clamp(14px,3vw,17px)/1.55 system-ui,sans-serif}
      .new-year-welcome__enter{margin-top:24px;padding:12px 20px;border:1px solid #ec263a;border-radius:999px;background:linear-gradient(110deg,#ed1f35,#8e101c);color:#fff;font:700 14px system-ui,sans-serif;box-shadow:0 0 18px #ee263944;cursor:pointer}
      .new-year-welcome__enter span{margin-left:9px}
      @media(max-width:480px){.new-year-welcome{padding:14px}.new-year-welcome__card{min-height:calc(100dvh - 28px);padding:56px 18px 34px;border-radius:20px}.new-year-welcome__toast{margin:20px auto 8px;width:min(240px,70vw)}.new-year-welcome__enter{margin-top:20px}}
      @media(prefers-reduced-motion:reduce){.new-year-welcome,.new-year-welcome__message{transition:none}.new-year-welcome__flute,.new-year-welcome__spark{animation:none}.new-year-welcome__message{opacity:1;transform:none}}
    `;
    document.head.append(style);
    dialog.addEventListener('close', () => style.remove(), { once: true });
    document.body.append(dialog);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    window.setTimeout(() => dialog.querySelector('.new-year-welcome__message')?.classList.add('is-visible'), 1600);
  }
}