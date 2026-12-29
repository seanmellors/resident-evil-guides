(() => {
  'use strict';

  const page = document.body.classList.contains('files-page') ? 'files' :
    document.body.classList.contains('raccoon-page') ? 'raccoons' : null;
  if (!page) return;

  const items = page === 'files'
    ? [...document.querySelectorAll('.file-entry')]
    : [...document.querySelectorAll('.raccoon-locations .guide-entry')];
  if (!items.length) return;

  const key = `re2-guide-progress-v1-${page}`;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) {}

  const heading = page === 'files'
    ? document.querySelector('.files-guide')
    : document.querySelector('.raccoon-intro');
  const controls = document.createElement('section');
  controls.className = 'progress-tools';
  controls.setAttribute('aria-label', 'Collection progress and filters');
  controls.innerHTML = `
    <div class="progress-tools-heading"><h2>${page === 'files' ? 'File checklist' : 'Mr. Raccoon checklist'}</h2>
      <p><span data-progress-count aria-live="polite" aria-atomic="true">0</span> of ${items.length} marked ${page === 'files' ? 'collected' : 'destroyed'}</p>
      <div class="progress-meter" role="progressbar" aria-label="${page === 'files' ? 'Files collected' : 'Mr. Raccoons destroyed'}" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="0"><span data-progress-meter></span></div>
    </div>
    <label class="progress-search">Search <input type="search" data-search placeholder="${page === 'files' ? 'Search files or locations' : 'Search locations'}"></label>
    <label class="progress-filter">${page === 'files' ? 'Character or run' : 'Route'}
      <select data-filter>${page === 'files'
        ? '<option value="all">All files</option><option value="Leon">Leon</option><option value="Claire">Claire</option><option value="2nd Run">2nd Run</option>'
        : '<option value="all">All locations</option><option value="shared">Shared</option><option value="leon">Leon only</option><option value="claire">Claire only</option><option value="second-run">2nd Run</option>'}</select>
    </label>
    <button type="button" class="progress-reset">Clear ${page === 'files' ? 'file' : 'Raccoon'} progress</button>`;
  if (page === 'files' && heading) heading.prepend(controls);
  else heading?.after(controls);

  const list = page === 'files' ? document.querySelector('.files-guide') : document.querySelector('.raccoon-guide');
  const search = controls.querySelector('[data-search]');
  const filter = controls.querySelector('[data-filter]');
  const count = controls.querySelector('[data-progress-count]');
  const meter = controls.querySelector('.progress-meter');
  const meterFill = controls.querySelector('[data-progress-meter]');
  const persist = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) {} };
  const update = () => {
    let checked = 0;
    items.forEach((item, index) => {
      const title = item.querySelector('h3')?.textContent.trim() || `item-${index + 1}`;
      const id = `${index}:${title}`;
      const done = Boolean(saved[id]);
      if (done) checked++;
      item.classList.toggle('is-collected', done);
      const textMatch = item.textContent.toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase());
      const choice = filter.value;
      let filterMatch = choice === 'all';
      if (page === 'files' && choice !== 'all') {
        filterMatch = choice === '2nd Run'
          ? item.closest('.guide-section')?.id === 'second-run' || /2nd run|second run/i.test(item.textContent)
          : item.textContent.toLocaleLowerCase().includes(choice.toLocaleLowerCase());
      }
      if (page === 'raccoons' && choice !== 'all') filterMatch = item.closest('.guide-section')?.id === choice;
      item.hidden = !(textMatch && filterMatch);
    });
    count.textContent = checked;
    meter.setAttribute('aria-valuenow', String(checked));
    meterFill.style.width = `${(checked / items.length) * 100}%`;
  };

  items.forEach((item, index) => {
    const title = item.querySelector('h3')?.textContent.trim() || `item-${index + 1}`;
    const id = `${index}:${title}`;
    const label = document.createElement('label');
    label.className = 'progress-check';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(saved[id]);
    checkbox.setAttribute('aria-label', `${page === 'files' ? 'Mark collected' : 'Mark destroyed'}: ${title}`);
    checkbox.addEventListener('change', () => { saved[id] = checkbox.checked; persist(); update(); });
    label.append(checkbox, document.createTextNode(page === 'files' ? ' Collected / read' : ' Destroyed'));
    item.prepend(label);
  });

  search.addEventListener('input', update);
  filter.addEventListener('change', update);
  controls.querySelector('.progress-reset').addEventListener('click', () => {
    saved = {};
    persist();
    items.forEach(item => { const checkbox = item.querySelector('.progress-check input'); if (checkbox) checkbox.checked = false; });
    update();
  });
  update();
})();
