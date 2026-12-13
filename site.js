const reel = document.querySelector('#hero-video');
const motionControl = document.querySelector('#reel-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function startPreview() {
  reel.play().catch(() => {});
}

motionControl.hidden = false;
motionControl.addEventListener('click', () => {
  if (reel.paused) startPreview();
  else reel.pause();
});
reel.addEventListener('play', () => { motionControl.textContent = 'Pause preview'; });
reel.addEventListener('pause', () => { motionControl.textContent = 'Play preview'; });
reducedMotion.addEventListener('change', (event) => {
  if (event.matches) reel.pause();
});
if (!reducedMotion.matches) startPreview();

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

if (tabs.length) {
  activate(Math.max(0, panels.findIndex((panel) => '#' + panel.id === window.location.hash)));
  tablist.hidden = false;
}

const model = document.querySelector('.device-model');
const deviceControls = document.querySelector('.device-controls');
let deviceAngle = 154;
deviceControls.hidden = false;
deviceControls.querySelectorAll('button').forEach((button) => {
  button.addEventListener('click', () => {
    const turn = Number(button.dataset.spin);
    if (button.dataset.view === 'front') deviceAngle = -24;
    else if (button.dataset.view === 'back') deviceAngle = 154;
    else deviceAngle += turn;
    model.style.setProperty('--device-angle', deviceAngle + 'deg');
  });
});
