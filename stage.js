export function mountStage(story) {
  const stage = story.querySelector('.stage');
  const scenes = [...stage.querySelectorAll('.scene')];
  const header = document.querySelector('.site-header');
  const lifecycle = new AbortController();
  const signal = lifecycle.signal;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 640px)');

  const bottom = 28030;
  const compression = .34;
  const entries = [
    [0, 0], [1620, 2590], [2590, 3380], [4400, 5280], [11680, 12550],
    [16310, 17420], [20230, 21580], [21965, 22995], [25590, 26935], [26935, 27975],
  ];
  const stops = [0, 2600, 4060, 5350, 12600, 17950, 21730, 24600, 26870, bottom];
  const [hero, intro, reel, work, services, process, questions, about, notes, contact] = scenes;
  const mask = hero.querySelector('.mask');
  const fins = intro.querySelector('.intro-fins');
  const track = work.querySelector('.work-track');
  const workImages = [...track.querySelectorAll('figure img')];
  const serviceFrames = [...services.querySelectorAll('.service-frame')];
  const serviceNames = [...services.querySelectorAll('.service-list li')];
  const serviceDetail = services.querySelector('.service-detail');
  const serviceBreaks = [12465, 13438, 14382, 15030, 15410, 16012, 17080];
  const instruments = [...process.querySelectorAll('.instrument')];
  const processWords = instruments.map((item) => item.querySelector('h3'));
  const processWord = process.querySelector('.process-word');
  const processHeading = process.querySelector('.process-heading');
  const aboutWords = [...about.querySelector('.about-words').children];
  const aboutObject = about.querySelector('.about-object');
  const noteLinks = [...notes.querySelectorAll('.notes-grid a')];
  const counters = [...about.querySelectorAll('[data-count]')];
  const footerObject = contact.querySelector('.footer-object');

  let enhanced = false;
  let pending = 0;
  let active = -1;
  let serviceActive = -1;
  let processActive = -1;
  const scroller = document.scrollingElement;
  let scrollSpan = 0;
  let scrollTarget = 0;
  let stageY = 0;
  let scrollFrame = 0;
  let scrollSpeed = 0;
  let gestureUntil = 0;
  let needsMeasure = false;
  let trackDistance = 0;
  let trackNeedsMeasure = true;
  let boot = 1;
  let bootStarted = 0;
  let pointerX = 0;
  let pointerY = 0;
  let drag = null;
  let finPull = { x: 0, y: 0 };
  let finRelease = null;
  let countStart = null;
  let counted = false;

  const clamp = (x) => Math.max(0, Math.min(1, x));
  const progress = (x, a, b) => clamp((x - a) / (b - a));
  const eased = (p) => p * p * (3 - 2 * p);
  const lerp = (a, b, p) => a + (b - a) * p;
  const ramp = (y, a, b) => eased(progress(y, a, b));
  const set = (el, name, value) => el.style.setProperty(name, value);
  const show = (el, amount, offset = 0) => {
    el.style.opacity = amount;
    el.style.transform = `translate3d(0,${offset}px,0)`;
  };

  function renderHero(y) {
    const reveal = ramp(boot, .08, .72);
    const clear = ramp(y, 0, 900);
    const leave = ramp(y, 1450, 2280);
    const open = ramp(y, 235, 1150);
    const lift = ramp(y, 1190, 2560);
    const surface = ramp(y, 100, 965);
    const hover = pointerX * progress(boot, .7, 1) * (1 - clear);
    const small = phone.matches;
    const x = (small ? 1 : 30) * (1 - open);
    const nearSurface = (small ? -27 : -25) * (1 - open);
    set(hero, '--surface-cover', `${(1 - surface) * 100}%`);
    set(hero, '--scan-draw', ramp(boot, 0, .25));
    set(hero, '--scan-alpha', 1 - ramp(boot, .21, .38));
    set(hero, '--photo-alpha', reveal * (1 - .7 * clear));
    set(hero, '--intro-photo', 1.055 - .055 * reveal + .075 * leave);
    set(hero, '--title-alpha', ramp(boot, .13, .73) * (1 - clear));
    set(hero, '--title-y', `${32 * (1 - reveal) - 100 * clear}px`);
    set(hero, '--ticker-alpha', ramp(y, 620, 845) * (1 - leave));
    set(mask, '--mask-x', `${x + hover * 2.1}vw`);
    set(mask, '--mask-y', `${nearSurface - 53 * lift + pointerY * .85 * (1 - clear)}svh`);
    set(mask, '--mask-angle', `${lerp(-10, 0, open) - lift * 5}deg`);
    set(mask, '--mask-size', lerp(.24, small ? .62 : .53, reveal) + (small ? .33 : .42) * open - .19 * lift);
    set(mask, '--mask-alpha', ramp(boot, .22, .65) * (1 - ramp(y, 2040, 2490)));
    set(mask, '--view-turn', `${(8 * (1 - open) + pointerX * 3) * (1 - leave)}deg`);
  }

  function renderIntro(y, now) {
    if (finRelease) {
      const amount = 1 - ramp(now, finRelease.start, finRelease.start + 540);
      finPull = { x: finRelease.x * amount, y: finRelease.y * amount };
      if (amount > 0) update();
      else finRelease = null;
    }
    const finsPath = ramp(y, 1600, 2980);
    fins.style.transform = `translate3d(calc(${finsPath * (phone.matches ? -17 : 21)}vw + ${finPull.x}px),calc(${lerp(10, -66, finsPath)}% + ${finPull.y}px),0) rotate(${lerp(-26, 32, finsPath)}deg) scale(${lerp(.52, 1, finsPath)})`;
    fins.style.opacity = ramp(y, 1750, 2360) * (1 - ramp(y, 2850, 3260));
  }

  function renderReel(y) {
    set(reel, '--reel-reef', ramp(y, 3500, 3970));
    set(reel, '--reel-wreck', ramp(y, 4110, 4450));
    set(reel, '--reel-label', ramp(y, 3300, 3990) * (1 - ramp(y, 4470, 4870)));
  }

  function renderWork(y) {
    if (trackNeedsMeasure) {
      trackDistance = Math.max(0, track.scrollWidth - stage.clientWidth);
      trackNeedsMeasure = false;
    }
    const travel = ramp(y, 5030, 9430);
    const close = ramp(y, 9370, 10200);
    set(work, '--track-x', `${-travel * trackDistance}px`);
    set(work, '--track-alpha', 1 - ramp(y, 9950, 10400));
    set(work, '--coda-mask', `${(1 - close) * 100}%`);
    set(work, '--coda-alpha', 1 - ramp(y, 11980, 12480));
    set(work, '--coda-split', `${28 * (1 - close) - 33 * ramp(y, 11630, 12480)}px`);
    workImages.forEach((img, i) => {
      const shift = Math.sin((travel * 6.6 - i) * 1.34) * 19 * (1 - close);
      set(img, '--work-bend', `${shift}deg`);
    });
  }

  function renderServices(y) {
    const next = serviceBreaks.findIndex((point) => y < point);
    const current = next === -1 ? serviceFrames.length - 1 : Math.max(0, next - 1);
    const enter = ramp(y, serviceBreaks[current], serviceBreaks[current] + 275);
    if (current !== serviceActive) {
      serviceActive = current;
      serviceNames.forEach((item, i) => item.classList.toggle('current', i === current));
      serviceFrames.forEach((item, i) => item.classList.toggle('current', i === current));
    }
    show(serviceFrames[current], .57 + .43 * enter, 37 * (1 - enter));
    const detail = serviceNames[current].dataset.detail;
    if (serviceDetail.textContent !== detail) serviceDetail.textContent = detail;
    show(serviceDetail, .35 + .65 * enter, 12 * (1 - enter));
  }

  function renderProcess(y) {
    const starts = [17320, 18490, 19380, 20190, 21120];
    const slot = starts.findIndex((start) => y < start) - 1;
    const current = y >= starts.at(-1) ? 3 : Math.max(0, slot);
    const step = progress(y, starts[current], starts[current + 1]);
    const arrive = ramp(step, 0, .28);
    const leave = ramp(step, .70, 1);
    if (current !== processActive) {
      processActive = current;
      instruments.forEach((item, i) => {
        item.classList.toggle('current', i === current);
        item.inert = i !== current;
      });
    }
    const item = instruments[current];
    item.style.opacity = arrive * (1 - leave);
    item.style.transform = `translate3d(${lerp(6, 0, arrive) - leave * 8}%,0,0) rotateX(${pointerY * -5}deg) rotateY(${lerp(48, 0, arrive) - 52 * leave + pointerX * 7}deg) rotateZ(${lerp(-11, 0, arrive) + 16 * leave}deg)`;
    const word = processWords[current].textContent;
    if (processWord.textContent !== word) processWord.textContent = word;
    processWord.style.opacity = .45 + .55 * arrive - .30 * leave;
    processWord.style.transform = `translate3d(-50%,calc(-50% + ${(1 - arrive) * 62 - leave * 65}px),0)`;
    show(processHeading, 1 - ramp(y, 19420, 20600), -20 * ramp(y, 19520, 20560));
  }

  function renderAbout(y, now) {
    const band = ramp(y, 22880, 24250);
    const card = ramp(y, 23990, 24820);
    const phrase = Math.min(1, Math.floor(band * 2));
    aboutWords.forEach((item, i) => {
      const word = i === phrase;
      const local = clamp(band * 2 - i);
      show(item, word ? (1 - card) * (.63 + .37 * local) : 0, (1 - local) * 24);
    });
    aboutObject.style.transform = `translate3d(${lerp(12, -17, band)}vw,${lerp(-100, -34, band)}%,0) rotate(${lerp(-42, 68, band)}deg) scale(${lerp(.43, 1.13, band)})`;
    aboutObject.style.opacity = ramp(y, 22810, 23350) * (1 - card);
    set(about, '--about-card-y', `${(1 - card) * 10}svh`);
    set(about, '--profile-in', ramp(y, 24840, 25780));
    set(about, '--about-card-alpha', card);
    set(about, '--about-card-scale', .38 + .62 * card);
    if (!counted && y >= 25170 && countStart === null) countStart = now;
    if (countStart !== null && !counted) {
      const amount = ramp(now, countStart, countStart + 990);
      counters.forEach((item) => {
        const value = String(Math.round(Number(item.dataset.count) * amount));
        if (item.textContent !== value) item.textContent = value;
      });
      counted = amount >= 1;
      if (!counted) update();
    }
  }

  function renderNotes(y) {
    noteLinks.forEach((link, i) => {
      const enter = ramp(y, 26080 + i * 205, 26810 + i * 160);
      show(link, enter, (1 - enter) * 65);
    });
  }

  function renderContact(y) {
    const dock = ramp(y, 27220, bottom);
    footerObject.style.transform = `translate3d(0,${lerp(-70, -38, dock)}%,0) rotate(${lerp(-24, 7, dock)}deg) scale(${lerp(.57, 1, dock)})`;
    footerObject.style.opacity = dock;
    set(footerObject, '--footer-drift', `${pointerX * 7}vw`);
  }

  // A single frame owns scroll layout, the visible chapters and their auxiliary motion.
  const renderScene = [
    renderHero, renderIntro, renderReel, renderWork, renderServices,
    renderProcess, null, renderAbout, renderNotes, renderContact,
  ];

  function resetFins() {
    const id = drag?.id;
    drag = null;
    finRelease = null;
    finPull = { x: 0, y: 0 };
    if (id !== undefined && fins.hasPointerCapture(id)) fins.releasePointerCapture(id);
  }

  function measure(preservePosition) {
    needsMeasure = false;
    const previousSpan = scrollSpan;
    const height = stage.clientHeight;
    set(story, '--story-height', `${scroller.clientHeight + bottom * height / 900 * compression}px`);
    scrollSpan = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
    trackNeedsMeasure = true;
    if (preservePosition && previousSpan && previousSpan !== scrollSpan) {
      scrollTo({ top: scrollTarget / bottom * scrollSpan, behavior: 'instant' });
    }
  }

  function scrollPosition(now) {
    const target = clamp(scrollY / scrollSpan) * bottom;
    // Ease wheel and touch input while keeping links and history navigation responsive.
    const gesture = now < gestureUntil || scrollFrame !== 0;
    scrollTarget = target;
    const distance = Math.abs(target - stageY);
    if (!gesture || distance * scrollSpan / bottom < 1) {
      stageY = target;
      scrollFrame = 0;
      scrollSpeed = 0;
    } else {
      const elapsed = scrollFrame ? Math.min(now - scrollFrame, 40) : 1000 / 60;
      // Keep traversing the timeline during native momentum and bound every rendered step.
      const direction = Math.sign(target - stageY);
      const speedLimit = Math.min(1.75, 1.06 + Math.max(0, distance - 1500) / 1300);
      const desired = direction * Math.min(speedLimit, distance / 395);
      if (Math.sign(scrollSpeed) !== direction) scrollSpeed = 0;
      scrollSpeed = lerp(scrollSpeed, desired, -Math.expm1(-elapsed / 78));
      stageY += direction * Math.min(distance, Math.abs(scrollSpeed * elapsed));
      scrollFrame = now;
      update();
    }
    return stageY;
  }

  function paint(now) {
    pending = 0;
    if (!enhanced) return;
    if (needsMeasure) measure(true);
    const y = scrollPosition(now);
    if (bootStarted) {
      boot = y > 120 ? 1 : clamp((now - bootStarted) / 2240);
      if (boot < 1) update();
      else bootStarted = 0;
    }

    let shown = 0;
    for (let i = 1; i < entries.length; i++) {
      if (progress(y, ...entries[i]) >= .53) shown = i;
    }
    if (shown !== active) {
      if (active === 1) resetFins();
      active = shown;
      scenes.forEach((scene, i) => {
        scene.inert = i !== active;
        scene.toggleAttribute('data-active', i === active);
      });
      header.toggleAttribute('data-light', scenes[shown].classList.contains('scene--sand'));
    }

    scenes.forEach((scene, i) => {
      const arrive = i === 0 ? 1 : progress(y, ...entries[i]);
      const next = entries[i + 1];
      const departing = next ? progress(y, ...next) : 0;
      const visible = arrive > 0 && departing < 1;
      scene.toggleAttribute('data-visible', visible);
      if (!visible) return;
      const slide = lerp(arrive, eased(arrive), .68);
      set(scene, '--scene-offset', `${(1 - slide) * 100}%`);
      set(scene, '--copy-opacity', .55 + .45 * ramp(arrive, .25, .95));
      set(scene, '--copy-shift', `${(1 - slide) * 42 - eased(departing) * 65}px`);
      renderScene[i]?.(y, now);
    });
  }

  function update() {
    if (pending) return;
    pending = requestAnimationFrame(paint);
  }

  function resize() {
    if (!enhanced) return;
    needsMeasure = true;
    update();
  }

  function navigate(hash, behavior) {
    const target = document.getElementById(hash.slice(1))?.closest('.scene');
    const index = scenes.indexOf(target);
    if (index < 0) return false;
    gestureUntil = 0;
    scrollFrame = 0;
    scrollSpeed = 0;
    scrollTo({ top: stops[index] / bottom * scrollSpan, behavior });
    return true;
  }

  function configure() {
    gestureUntil = 0;
    scrollFrame = 0;
    scrollSpeed = 0;
    enhanced = !reduce.matches;
    document.documentElement.classList.toggle('motion-ready', enhanced);
    if (enhanced) {
      measure(false);
      if (location.hash) navigate(location.hash, 'instant');
      update();
    } else {
      resetFins();
      boot = 1;
      bootStarted = 0;
      for (const el of stage.querySelectorAll('[style]')) el.removeAttribute('style');
      story.style.removeProperty('--story-height');
      header.removeAttribute('data-light');
      [...scenes, ...instruments].forEach((scene) => { scene.inert = false; });
      active = -1;
      serviceActive = -1;
      processActive = -1;
    }
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!enhanced || !link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const hash = link.getAttribute('href');
    if (!navigate(hash, 'smooth')) return;
    event.preventDefault();
    if (location.hash !== hash) history.pushState(history.state, '', hash);
  }, { signal });
  stage.addEventListener('pointermove', (event) => {
    if (!enhanced || event.pointerType !== 'mouse') return;
    pointerX = (event.clientX / innerWidth - .5) * 2;
    pointerY = (event.clientY / innerHeight - .5) * 2;
    if (drag && event.pointerId === drag.id) {
      const limitX = Math.min(innerWidth * .24, 245);
      const limitY = Math.min(innerHeight * .22, 160);
      finPull = {
        x: Math.max(-limitX, Math.min(limitX, event.clientX - drag.x)),
        y: Math.max(-limitY, Math.min(limitY, event.clientY - drag.y)),
      };
    }
    if ([0, 1, 5, 9].includes(active)) update();
  }, { signal });
  stage.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
    if ([0, 1, 5, 9].includes(active)) update();
  }, { signal });
  fins.addEventListener('pointerdown', (event) => {
    if (!enhanced || active !== 1 || event.pointerType !== 'mouse' || event.button !== 0) return;
    finRelease = null;
    drag = { id: event.pointerId, x: event.clientX - finPull.x, y: event.clientY - finPull.y };
    fins.setPointerCapture(event.pointerId);
    event.preventDefault();
  }, { signal });
  for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    fins.addEventListener(eventName, () => {
      if (!drag) return;
      drag = null;
      finRelease = { ...finPull, start: performance.now() };
      update();
    }, { signal });
  }
  for (const eventName of ['wheel', 'touchmove']) {
    window.addEventListener(eventName, () => {
      if (enhanced) gestureUntil = performance.now() + 700;
    }, { passive: true, signal });
  }
  window.addEventListener('scroll', update, { passive: true, signal });
  window.addEventListener('resize', resize, { passive: true, signal });
  window.addEventListener('popstate', () => { if (enhanced && location.pathname === '/') navigate(location.hash || '#surface', 'instant'); }, { signal });
  reduce.addEventListener('change', configure, { signal });
  if (!reduce.matches && !location.hash && scrollY === 0) {
    boot = 0;
    bootStarted = performance.now();
  }
  configure();

  return {
    refresh: resize,
    dispose() {
      lifecycle.abort();
      cancelAnimationFrame(pending);
      resetFins();
      document.documentElement.classList.remove('motion-ready');
      header.removeAttribute('data-light');
    },
  };
}
