const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const opening = document.querySelector('.opening');
const model = opening.querySelector('.device-model');
const controls = opening.querySelector('.device-controls');
const chapters = Array.from(opening.querySelectorAll('.opening-chapter'));
let currentChapter = 0;
let angle = 154;
let manual = false;
let pendingFrame = 0;
let origin = 0;
let distance = 1;

function setAngle(next) {
  angle = next;
  model.style.setProperty('--device-angle', next + 'deg');
}

function updateScroll() {
  pendingFrame = 0;
  if (reducedMotion.matches) return;
  const progress = Math.min(1, Math.max(0, (window.scrollY - origin) / distance));
  const chapter = progress >= .66 ? 2 : progress >= .29 ? 1 : 0;
  if (chapter !== currentChapter) {
    currentChapter = chapter;
    manual = false;
    model.classList.remove('is-manual');
    chapters.forEach((item, index) => item.classList.toggle('is-current', index === chapter));
  }

  opening.style.setProperty('--opening-progress', Math.max(.025, progress));
  if (!manual) {
    const turn = Math.min(1, Math.max(0, (progress - .08) / .51));
    const eased = turn * turn * (3 - 2 * turn);
    setAngle(154 + 182 * eased + 36 * Math.max(0, progress - .6) / .4);
  }
}

function requestUpdate() {
  if (!pendingFrame && !reducedMotion.matches) pendingFrame = requestAnimationFrame(updateScroll);
}

function measureOpening() {
  origin = window.scrollY + opening.getBoundingClientRect().top;
  distance = Math.max(1, opening.offsetHeight - opening.querySelector('.opening-sticky').offsetHeight);
  requestUpdate();
}

function setupMotion() {
  opening.classList.toggle('is-scroll', !reducedMotion.matches);
  if (reducedMotion.matches) {
    currentChapter = 0;
    chapters.forEach((item, index) => item.classList.toggle('is-current', index === 0));
    if (!manual) setAngle(154);
  }
  measureOpening();
}

controls.hidden = false;
controls.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => {
    manual = true;
    model.classList.add('is-manual');
    const revolution = Math.round(angle / 360) * 360;
    if (button.dataset.view === 'front') setAngle(revolution - 24);
    else if (button.dataset.view === 'back') setAngle(revolution + (angle - revolution < -26 ? -206 : 154));
    else setAngle(angle + Number(button.dataset.spin));
  });
});

window.addEventListener('scroll', requestUpdate, { passive: true });
window.addEventListener('resize', measureOpening);
reducedMotion.addEventListener('change', setupMotion);
setupMotion();

const panels = Array.from(document.querySelectorAll('.feature[data-tab]'));
const tablist = document.querySelector('.feature-tabs');
tablist.setAttribute('role', 'tablist');
tablist.setAttribute('aria-label', 'Explore Sentri features');

const tabs = panels.map((panel) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = 'tab-' + panel.id;
  tab.textContent = panel.dataset.tab;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tablist.append(tab);
  return tab;
});

function activate(index, focus = false) {
  tabs.forEach((tab, position) => {
    tab.setAttribute('aria-selected', String(position === index));
    tab.tabIndex = position === index ? 0 : -1;
    panels[position].hidden = position !== index;
  });
  if (focus) tabs[index].focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activate(index));
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    activate(destinations[event.key], true);
  });
});

function selectLinkedFeature() {
  const index = panels.findIndex((panel) => '#' + panel.id === window.location.hash);
  if (index < 0) return;
  activate(index);
  requestAnimationFrame(() => panels[index].scrollIntoView({ block: 'start' }));
}

if (tabs.length) {
  activate(0);
  tablist.hidden = false;
  selectLinkedFeature();
  window.addEventListener('hashchange', selectLinkedFeature);
  document.querySelector('.feature-shortcut').addEventListener('click', selectLinkedFeature);
}
