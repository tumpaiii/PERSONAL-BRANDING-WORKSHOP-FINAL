import { animate } from "framer-motion";

export function initializeWorkshopInteractions() {
  const controller = new AbortController();
  const observers = [];
  const frames = new Set();
  const disposers = [];

  const listen = (target, type, handler, options) => {
    target.addEventListener(type, handler, { ...options, signal: controller.signal });
  };
  const observeIntersection = (callback, options) => {
    const observer = new IntersectionObserver(callback, options);
    observers.push(observer);
    return observer;
  };
  const observeResize = (callback) => {
    const observer = new ResizeObserver(callback);
    observers.push(observer);
    return observer;
  };
  const scheduleFrame = (callback) => {
    const frame = requestAnimationFrame((now) => {
      frames.delete(frame);
      callback(now);
    });
    frames.add(frame);
    return frame;
  };
  const cancelFrame = (frame) => {
    cancelAnimationFrame(frame);
    frames.delete(frame);
  };

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pendingFrame = 0;

  function updateOverlap() {
    pendingFrame = 0;
    updateExerciseFilmMotion();
  }

  function scheduleOverlap() {
    if (!pendingFrame) pendingFrame = scheduleFrame(updateOverlap);
  }

  listen(window, 'scroll', scheduleOverlap, {passive:true});
  listen(window, 'resize', scheduleOverlap);
  listen(reducedMotion, 'change', scheduleOverlap);
  scheduleOverlap();

  const exerciseFilm = document.querySelector('.exercise-film');
  const exerciseStage = exerciseFilm.querySelector('.exercise-film-stage');
  const exerciseSlot = exerciseFilm.querySelector('.exercise-film-slot');
  const exerciseVideo = exerciseFilm.querySelector('video');

  function updateExerciseFilmMotion() {
    const bounds = exerciseFilm.getBoundingClientRect();
    const progress = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - innerHeight * 1.2)));
    const eased = progress * progress * (3 - 2 * progress);
    const stage = exerciseStage.getBoundingClientRect();
    const slot = exerciseSlot.getBoundingClientRect();
    const startX = slot.left - stage.left + slot.width / 2;
    const startY = slot.top - stage.top + slot.height / 2;
    const interpolate = (start, end) => (start + (end - start) * eased) + 'px';
    exerciseFilm.style.setProperty('--film-width', interpolate(slot.width, stage.width));
    exerciseFilm.style.setProperty('--film-height', interpolate(slot.height, stage.height));
    exerciseFilm.style.setProperty('--film-x', interpolate(startX, stage.width / 2));
    exerciseFilm.style.setProperty('--film-y', interpolate(startY, stage.height / 2));
    exerciseFilm.style.setProperty('--film-title-opacity', String(1 - Math.min(1, eased * 1.45)));
  }

  observeIntersection(([entry]) => {
    if (!entry.isIntersecting || reducedMotion.matches) exerciseVideo.pause();
    else exerciseVideo.play().catch(() => {});
  }, {threshold:.1}).observe(exerciseVideo);
  listen(reducedMotion, 'change', (event) => {
    if (event.matches) exerciseVideo.pause();
  });

  const registrationForm = document.querySelector('.registration-form');
  listen(registrationForm, 'submit', (event) => {
    event.preventDefault();
    registrationForm.querySelector('.registration-note').textContent =
      'Preview complete. Your details were not sent and no seat was reserved.';
  });
  const registrationInner = document.querySelector('.registration-inner');
  observeIntersection(([entry], observer) => {
    if (!entry.isIntersecting) return;
    registrationInner.classList.add('registration-enter');
    observer.disconnect();
  }, {threshold:.15}).observe(registrationInner);

  const footerBrand = document.querySelector('.footer-brand');
  observeIntersection(([entry]) => {
    footerBrand.classList.toggle('reveal-wordmark', entry.isIntersecting);
  }, {threshold:.26}).observe(footerBrand);

  const introVideos = document.querySelectorAll('.audience-cover-video, .speaker-intro-video');
  const visibleIntroVideos = new Set();

  function syncIntroVideo(video) {
    if (!visibleIntroVideos.has(video) || reducedMotion.matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  }

  const introVideoObserver = observeIntersection((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= .15) visibleIntroVideos.add(target);
      else visibleIntroVideos.delete(target);
      syncIntroVideo(target);
    }
  }, { threshold: .15 });
  introVideos.forEach((video) => introVideoObserver.observe(video));
  listen(reducedMotion, 'change', () => introVideos.forEach(syncIntroVideo));

  const fitSection = document.querySelector('.audience-fit');
  const fitStage = fitSection.querySelector('.fit-stage');
  const fitTrack = fitSection.querySelector('.fit-panels');
  const fitDesktop = matchMedia('(min-width:1024px) and (min-height:650px)');
  let fitFrame = 0;

  function positionFitTrack() {
    fitFrame = 0;
    const enabled = fitDesktop.matches && !reducedMotion.matches;
    fitSection.classList.toggle('fit-scroll-enabled', enabled);
    if (!enabled) {
      fitSection.style.removeProperty('--fit-runway');
      fitTrack.style.removeProperty('--fit-shift');
      return;
    }
    const travel = Math.max(0, fitTrack.offsetWidth - fitStage.clientWidth);
    const runway = Math.max(1, travel);
    fitSection.style.setProperty('--fit-runway', runway + 'px');
    const shift = Math.min(travel, Math.max(0, -fitSection.getBoundingClientRect().top));
    fitTrack.style.setProperty('--fit-shift', -shift + 'px');
  }

  function scheduleFitTrack() {
    if (!fitFrame) fitFrame = scheduleFrame(positionFitTrack);
  }
  listen(window, 'scroll', scheduleFitTrack, { passive: true });
  listen(window, 'resize', scheduleFitTrack);
  listen(fitDesktop, 'change', scheduleFitTrack);
  listen(reducedMotion, 'change', scheduleFitTrack);
  scheduleFitTrack();

  const entranceObserver = observeIntersection((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('motion-enter');
      observer.unobserve(entry.target);
    }
  }, {threshold:.15});
  document.querySelectorAll('.practice-intro, .registration-heading, .pricing-intro, .pricing-ticket')
    .forEach((element) => entranceObserver.observe(element));

  const finePointer = matchMedia('(pointer:fine)');
  let scrollTarget = 0;
  let smoothFrame = 0;

  function cancelSmoothScroll() {
    cancelFrame(smoothFrame);
    smoothFrame = 0;
  }

  function easeWheelScroll() {
    const delta = scrollTarget - scrollY;
    window.scrollTo({top:Math.abs(delta) <= 1 ? scrollTarget : scrollY + delta * .24,behavior:'instant'});
    smoothFrame = Math.abs(delta) <= 1 ? 0 : scheduleFrame(easeWheelScroll);
  }

  listen(window, 'wheel', (event) => {
    if (reducedMotion.matches || !finePointer.matches || !event.cancelable ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        event.target.closest('input, textarea, select, [contenteditable]')) return;

    const wheelDelta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    scrollTarget = Math.max(0, Math.min(maxScroll, (smoothFrame ? scrollTarget : scrollY) + wheelDelta));
    event.preventDefault();
    if (!smoothFrame) smoothFrame = scheduleFrame(easeWheelScroll);
  }, {passive:false});

  for (const eventName of ['keydown','pointerdown','touchstart','resize','hashchange']) {
    listen(window, eventName, cancelSmoothScroll, {passive:true});
  }
  listen(reducedMotion, 'change', cancelSmoothScroll);

  const exerciseTabs = Array.from(document.querySelectorAll('.workshop-tabs button'));

  function selectExerciseTab(selected) {
    for (const tab of exerciseTabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
  }

  exerciseTabs.forEach((tab, index) => {
    listen(tab, 'click', () => selectExerciseTab(tab));
    listen(tab, 'keydown', (event) => {
      const last = exerciseTabs.length - 1;
      const next = {
        ArrowLeft: index === 0 ? last : index - 1,
        ArrowRight: index === last ? 0 : index + 1,
        Home: 0,
        End: last
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectExerciseTab(exerciseTabs[next]);
      exerciseTabs[next].focus();
    });
  });

  const backgroundVideo = document.querySelector('.workshop-hero-video');
  function updateBackgroundMotion() {
    if (reducedMotion.matches) {
      backgroundVideo.pause();
      return;
    }

    backgroundVideo.play().catch(() => {});
  }

  listen(reducedMotion, 'change', updateBackgroundMotion);
  updateBackgroundMotion();

  const registrationFinale = document.querySelector('.registration-finale');
  const pinnedRegistration = registrationFinale.querySelector('.registration');

  function updateRegistrationHeight() {
    registrationFinale.style.setProperty('--registration-height', pinnedRegistration.offsetHeight + 'px');
  }
  if ('ResizeObserver' in window) {
    updateRegistrationHeight();
    observeResize(updateRegistrationHeight).observe(pinnedRegistration);
    registrationFinale.classList.add('has-footer-reveal');
  }

  const overviewEntrance = observeIntersection((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reducedMotion.matches) continue;
      target.classList.add('overview-entered');
      const counter = target.querySelector('[data-overview-count]');
      if (!counter) continue;
      const end = Number(counter.dataset.overviewCount);
      const delay = parseFloat(getComputedStyle(target).animationDelay) || 0;
      counter.textContent = '0';
      const animation = animate(0, end, {
        delay,
        duration: .76,
        ease: 'linear',
        onUpdate(value) {
          if (reducedMotion.matches) {
            animation.stop();
            counter.textContent = String(end);
            return;
          }
          counter.textContent = String(Math.floor(value));
        },
      });
      disposers.push(() => animation.stop());
    }
  }, {threshold:.2});
  document.querySelectorAll('.overview-card').forEach((item) => overviewEntrance.observe(item));

  const sectionTitles = document.querySelectorAll('[data-section-heading]');
  const sectionTitleObserver = observeIntersection((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle('overview-title-revealed', entry.isIntersecting);
    }
  }, { threshold: .15 });

  sectionTitles.forEach((heading) => {
    if (heading.querySelector('.overview-title-word')) {
      sectionTitleObserver.observe(heading);
      return;
    }
    const label = (heading.innerText || heading.textContent).replace(/\s+/g, ' ').trim();
    heading.setAttribute('aria-label', label);
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      if (/\S/.test(walker.currentNode.textContent)) textNodes.push(walker.currentNode);
    }

    let index = 0;
    for (const node of textNodes) {
      const fragment = document.createDocumentFragment();
      for (const token of node.textContent.split(/(\s+)/)) {
        if (!token) continue;
        if (/^\s+$/.test(token)) {
          fragment.append(token);
          continue;
        }
        const mask = document.createElement('span');
        const word = document.createElement('span');
        mask.className = 'overview-title-word';
        mask.setAttribute('aria-hidden', 'true');
        mask.style.setProperty('--word-delay', Math.min(index * 47, 710) + 'ms');
        word.textContent = token;
        mask.append(word);
        fragment.append(mask);
        index += 1;
      }
      node.replaceWith(fragment);
    }
    sectionTitleObserver.observe(heading);
  });

  const fieldNotes = document.querySelector('.field-notes');
  const notesStage = fieldNotes.querySelector('.field-notes-stage');
  const notesTrack = fieldNotes.querySelector('.field-notes-track');
  const notesCards = Array.from(notesTrack.children);
  const exampleStories = document.querySelector('.example-stories');
  const notesDesktop = matchMedia('(min-width:1024px) and (min-height:650px)');
  let notesFrame = 0;

  function positionFieldNotes() {
    notesFrame = 0;
    const pinned = notesDesktop.matches && !reducedMotion.matches;
    fieldNotes.classList.toggle('is-pinned', pinned);
    if (!pinned) {
      fieldNotes.style.removeProperty('height');
      return;
    }

    const firstCard = notesCards[0];
    const lastCard = notesCards.at(-1);
    const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth / 2;
    const lastCenter = lastCard.offsetLeft + lastCard.offsetWidth / 2;
    const travel = Math.max(1, lastCenter - firstCenter);
    const range = travel * .75;
    fieldNotes.style.height = (notesStage.offsetHeight + range) + 'px';
    const shift = Math.max(0, Math.min(range, -fieldNotes.getBoundingClientRect().top));
    notesTrack.style.setProperty('--notes-x', (notesStage.clientWidth / 2 - firstCenter - shift / range * travel) + 'px');
  }

  function scheduleFieldNotes() {
    if (!notesFrame) notesFrame = scheduleFrame(positionFieldNotes);
  }

  listen(window, 'scroll', scheduleFieldNotes, { passive: true });
  listen(window, 'resize', scheduleFieldNotes);
  listen(reducedMotion, 'change', scheduleFieldNotes);
  listen(notesTrack, 'focusin', (event) => {
    if (!fieldNotes.classList.contains('is-pinned')) return;
    const card = event.target.closest('.field-note');
    const firstCard = notesCards[0];
    const centerOffset = card.offsetLeft + card.offsetWidth / 2 - firstCard.offsetLeft - firstCard.offsetWidth / 2;
    window.scrollTo({
      top: scrollY + fieldNotes.getBoundingClientRect().top + centerOffset * .75,
      behavior: 'instant'
    });
  });
  scheduleFieldNotes();

  if ('ResizeObserver' in window) {
    const updateExampleHeight = () => {
      exampleStories.style.setProperty('--examples-height', exampleStories.offsetHeight + 'px');
    };
    updateExampleHeight();
    observeResize(updateExampleHeight).observe(exampleStories);
  }

  listen(fitTrack, 'focusin', (event) => {
    if (!fitSection.classList.contains('fit-scroll-enabled')) return;
    const card = event.target.closest('.fit-panel');
    const bounds = card.getBoundingClientRect();
    const stageBounds = fitStage.getBoundingClientRect();
    if (bounds.left >= stageBounds.left && bounds.right <= stageBounds.right) return;
    const travel = fitTrack.offsetWidth - fitStage.clientWidth;
    const offset = Math.max(0, Math.min(travel, card.offsetLeft - fitStage.clientWidth * .03));
    window.scrollTo({
      top: window.scrollY + fitSection.getBoundingClientRect().top + offset,
      behavior: 'instant'
    });
  });

  return () => {
    controller.abort();
    observers.forEach((observer) => observer.disconnect());
    frames.forEach(cancelAnimationFrame);
    disposers.forEach((dispose) => dispose());
    [backgroundVideo, exerciseVideo, ...introVideos].forEach((video) => video.pause());
  };
}
