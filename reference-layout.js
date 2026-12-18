const entries = [...document.querySelectorAll('.request-entry')];
const groups = [...document.querySelectorAll('.request-group')];
const filter = document.querySelector('#command-filter');
const reset = document.querySelector('#clear-filter');
const status = document.querySelector('#filter-status');

function filterEntries() {
  const query = filter.value.trim().toLocaleLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  let count = 0;
  for (const entry of entries) {
    const text = (entry.textContent + ' ' + entry.id.replaceAll('-', ' ')).toLocaleLowerCase();
    const show = words.every(word => text.includes(word));
    entry.hidden = !show;
    if (show) count++;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector('.request-entry:not([hidden])');
  }
  status.textContent = !query ? '' : count === 0 ? 'No requests match. Try a different term.' :
    count === 1 ? '1 matching request' : count + ' matching requests';
  reset.hidden = !filter.value;
}

function revealLinkTarget() {
  let id;
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  if (target.hidden || target.closest('[hidden]')) {
    filter.value = '';
    filterEntries();
    target.scrollIntoView();
  }
  if (target.matches('details.request-entry')) target.open = true;
}

filter.closest('.reference-filter').hidden = false;
filter.addEventListener('input', filterEntries);
reset.addEventListener('click', () => {
  filter.value = '';
  filterEntries();
  filter.focus();
});
window.addEventListener('hashchange', revealLinkTarget);
document.querySelector('.reference-index').addEventListener('click', event => {
  if (event.target.closest('a') && filter.value) {
    filter.value = '';
    filterEntries();
  }
});
revealLinkTarget();
