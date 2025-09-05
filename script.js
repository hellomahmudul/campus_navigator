// ---------------------- Data Model ----------------------
const DATA = {
  buildings: {
    old_science: {
      id: 'old_science',
      name: 'Old Science Building',
      type: 'academic',
      floors: [
        {
          name: '1st Floor', items: [
            { label: 'CSE Dept Room', type: 'department', tags: ['cse', 'office'] },
            { label: 'ESE Dept Room', type: 'department', tags: ['ese', 'office'] },
          ]
        },
        {
          name: '2nd Floor: Dept. of CSE', items: [
            { label: 'CSE Dept. Offices', type: 'office_Room: 206', tags: ['cse']},
            { label: 'Chairman Room', type: 'office_Room: 205', tags: ['chairman', 'cse'] },
            { label: 'Hardware Lab', type: 'lab', tags: ['hardware', 'eee'] },
            { label: 'Software Lab I', type: 'lab_Room: 207', tags: ['software', 'cse'] },
            { label: 'Software Lab II', type: 'lab', tags: ['software', 'cse'] },
          ]
        },
        {
          name: '3rd Floor', items: [
            { label: 'Classrooms', type: 'classroom: 301, 302, 303' },
            { label: 'Masters Lab', type: 'Room: 304' },
            { label: 'ESE Head’s Room', type: 'office', tags: ['ese', 'head'] },
          ]
        },
        {
          name: '4th Floor: Dept. of EEE', items: [
            { label: 'EEE Dept. Offices', type: 'office_on your left', tags: ['eee']},
            { label: 'Chairman Room (EEE)', type: 'office_on your left', tags: ['eee', 'chairman'] },
            { label: 'Teachers’ Personal Rooms', type: 'office_straight from entrance, left corner ' },
            { label: 'Hardware Lab I', type: 'lab_on your left' },
            { label: 'Software Labs I', type: 'lab: 412_on your right' },
            { label: 'Software Labs II', type: 'lab: 418_on your right' },
          ]
        },
        {
          name: '5th Floor: Dept. of EEE', items: [
            { label: 'Classrooms', type: 'classroom: 505, 512, 513, 518' },
            { label: 'Hardware Lab II', type: 'lab_on your left' },
            { label: 'Teachers’ Personal Rooms', type: 'office_straight from entrance, left corner ' },
          ]
        },
      ],
      teachers: [
        { name: 'Dr. Md. Mahbubur Rahman', room: 'Teachers’ Personal Rooms', floor: '4th Floor' },
        { name: 'Dr. Md. Ali Asgar', room: 'Chairman Room (EEE)', floor: '4th Floor' },
        { name: 'Kazi Md Shahiduzzaman', room: 'Teachers’ Personal Rooms', floor: '4th Floor' },
        { name: 'Bijoy Kumer Karmaker', room: 'Teachers’ Personal Rooms', floor: '4th Floor' },
        { name: 'Dr. SHUAIB MAHMUD', room: 'Teachers’ Personal Rooms', floor: '4th Floor' },
        { name: 'FIROZ SARKAR', room: 'Teachers’ Personal Rooms', floor: '5th Floor: 501' },
        { name: 'DR. TUSHAR KANTI SAHA', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: 201' },
        { name: 'DR. A. H. M. KAMAL', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: 202' },
        { name: 'DR. MST. JANNATUL FERDOUS', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: 203' },
        { name: 'DR. MD. SUJAN ALI', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: 204' },
        { name: 'DR. MD. SELIM AL MAMUN', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: 208' },
        { name: 'DR. UZZAL KUMAR PRODHAN', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: ###' },
        { name: 'DR. MD. SAIFUL ISLAM', room: 'Teachers’ Personal Rooms', floor: '2nd Floor: 201' },
      ],
    },
    admin_block: {
      id: 'admin_block',
      name: 'Old Administration',
      type: 'admin',
      floors: [
        { name: 'Ground Floor', items: [{ label: 'Public Help Desk', type: 'office' }, { label: 'Admissions', type: 'office' }] },
        { name: '1st Floor', items: [{ label: '###', type: 'office' }, { label: 'HR', type: 'office' }] },
        { name: '2nd Floor', items: [{ label: 'Exam Controller', type: 'office' }] },
      ],
      teachers: [],
    },
    admin_block2: {
      id: 'admin_block2',
      name: 'New Administration',
      type: 'admin',
      floors: [
        { name: 'Ground Floor', items: [{ label: 'Public Help Desk', type: 'office' }, { label: 'Admissions', type: 'office' }] },
        { name: '1st Floor', items: [{ label: 'Registrar', type: 'office' }, { label: 'HR', type: 'office' }] },
        { name: '2nd Floor', items: [{ label: 'Vice-Chancellor', type: 'office' }] },
      ],
      teachers: [],
    },
    old_arts: {
      id: 'old_arts',
      name: 'Old Arts Building',
      type: 'academic',
      floors: [
        {
          name: '1st Floor', items: [
            { label: '### Dept Room', type: 'department', tags: ['Bangla', 'office'] },
            { label: '### Dept Room', type: 'department', tags: ['###', 'office'] },
          ]
        },
        {
          name: '2nd Floor', items: [
            { label: 'Teachers’ Rooms', type: 'office' },

          ]
        },
        {
          name: '3rd Floor: Dept. of ###', items: [
            { label: '### Dept. Offices', type: 'office_on your left', tags: ['###'] },
            { label: 'Chairman Room', type: 'office_on your left', tags: ['###', 'chairman'] },
            { label: 'Classroom 301', type: 'classroom' },
            { label: 'Classroom 302', type: 'classroom' },
            { label: 'Classroom 303', type: 'classroom' },
          ]
        },
        {
          name: '4th Floor: Dept. of ###', items: [
            
            { label: 'Chairman Room', type: 'office_on your left', tags: ['###', 'chairman'] },
            { label: 'Teachers’ Personal Rooms', type: 'office_straight from entrance, left corner ' },
            
          ]
        },
        {
          name: '5th Floor: Dept. of EEE', items: [
            { label: 'Classroom 505', type: 'classroom' },
            { label: 'Classroom 512', type: 'classroom' },
            { label: 'Classroom 513', type: 'classroom' },
            { label: 'Classroom 518', type: 'classroom' },
            
          ]
        },
      ],
      teachers: [
        { name: '#', room: 'Teachers’ Personal Rooms', floor: '#' },
        { name: '#', room: 'Chairman Room (EEE)', floor: '#' },
        { name: '#', room: 'Teachers’ Personal Rooms', floor: '#' },
        { name: '#', room: 'Teachers’ Personal Rooms', floor: '#' },
        { name: '#', room: 'Teachers’ Personal Rooms', floor: '#' },
        { name: '#', room: 'Teachers’ Personal Rooms', floor: '#' },
      ],
    },
  }
};

// ---------------------- Utilities ----------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, '-'); }

function showToast(x, y, text) {
  const t = $('#toast');
  t.textContent = text;
  t.style.left = x + 'px';
  t.style.top = y + 'px';
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 1200);
}

function setHash(params) {
  const url = new URL(location);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  history.replaceState({}, '', url);
}

function getHash(key) {
  return new URL(location).searchParams.get(key);
}

// ---------------------- Map interactions ----------------------
const svg = document.getElementById('campus');
svg.addEventListener('click', e => {
  const g = e.target.closest('.bldg');
  if (!g) return;
  const id = g.dataset.id;
  showToast(e.clientX, e.clientY, DATA.buildings[id].name + ' — click to open');
  openDrawer(id);
});

svg.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    const g = e.target.closest('.bldg');
    if (g) openDrawer(g.dataset.id);
  }
});

function focusBuilding(id) {
  const node = $(`.bldg[data-id="${id}"]`);
  if (!node) return;
  node.classList.add('focusPulse');
  setTimeout(() => node.classList.remove('focusPulse'), 800);
  openDrawer(id);
}

// ---------------------- Drawer rendering ----------------------
const drawer = document.getElementById('drawer');
const floorsEl = document.getElementById('floors');

function renderFloors(building) {
  floorsEl.innerHTML = '';
  building.floors.forEach((floor, idx) => {
    const det = document.createElement('details');
    det.className = 'blist';
    if (idx === 0) det.open = true;
    const sum = document.createElement('summary');
    sum.innerHTML = `<span>${floor.name}</span><small style="color:var(--muted)">${floor.items.length} items</small>`;
    det.appendChild(sum);
    const wrap = document.createElement('div');
    wrap.className = 'rooms';
    floor.items.forEach(it => {
      const row = document.createElement('div');
      row.className = 'room';
      row.innerHTML = `<div><strong>${it.label}</strong><div><small>${it.type}</small></div></div>` +
        `<button class="btn ghost" data-jump="${it.label}">Locate</button>`;
      wrap.appendChild(row);
    });
    det.appendChild(wrap);
    floorsEl.appendChild(det);
  });

  floorsEl.addEventListener('click', e => {
    const btn = e.target.closest('button[data-jump]');
    if (!btn) return;
    const q = btn.getAttribute('data-jump');
    jumpToItem(building.id, q);
  });
}

function openDrawer(id) {
  const b = DATA.buildings[id];
  if (!b) return;
  $('#drawerTitle').textContent = b.name;
  $('#drawerSubtitle').textContent = 'Floor-wise directory';
  $('#searchResults').hidden = true; // hide dropdown when opening drawer
  renderFloors(b);
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  setHash({ building: id });
}

$('#closeDrawer').addEventListener('click', () => {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  setHash({ building: '' });
});

// ---------------------- Search (dropdown under header bar) ----------------------
const search = document.getElementById('search');
const clearSearch = document.getElementById('clearSearch');
const results = document.getElementById('searchResults');

document.addEventListener('keydown', e => { if (e.key === '/') { e.preventDefault(); search.focus(); } });

clearSearch.addEventListener('click', () => {
  search.value = '';
  results.hidden = true;
  $('#drawerSubtitle').textContent = 'Floor-wise directory';
});

search.addEventListener('focus', () => {
  if (search.value.trim()) results.hidden = false;
});

search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  if (!q) { results.hidden = true; return; }
  const list = findItems(q);
  renderSearchResults(list, q);
});

function findItems(q) {
  const hits = [];
  for (const b of Object.values(DATA.buildings)) {
    // Rooms/labs/offices
    b.floors.forEach(f => f.items.forEach(it => {
      const hay = (it.label + ' ' + (it.tags || []).join(' ')).toLowerCase();
      if (hay.includes(q)) hits.push({ type: 'place', building: b, floor: f, item: it });
    }));
    // Teachers
    b.teachers.forEach(t => {
      const hay = (t.name + ' ' + t.room).toLowerCase();
      if (hay.includes(q)) hits.push({ type: 'teacher', building: b, teacher: t });
    });
  }
  return hits;
}

function renderSearchResults(hits, q) {
  results.innerHTML = '';
  $('#drawerSubtitle').textContent = `Search results for "${q}" (${hits.length})`;
  results.hidden = false;

  if (hits.length === 0) {
    results.innerHTML = '<div class="result" role="option" aria-disabled="true">No matches found.</div>';
    return;
  }

  hits.slice(0, 40).forEach(h => {
    const div = document.createElement('div');
    div.className = 'result';
    div.setAttribute('role', 'option');
    if (h.type === 'place') {
      div.innerHTML = `<strong>${h.item.label}</strong> <small style="color:var(--muted)">— ${h.building.name} • ${h.floor.name}</small>`;
      div.addEventListener('click', () => {
        openDrawer(h.building.id);
        jumpToItem(h.building.id, h.item.label);
        results.hidden = true;
      });
    } else {
      div.innerHTML = `<strong>${h.teacher.name}</strong> <small style="color:var(--muted)">— ${h.teacher.room}, ${h.teacher.floor} • ${h.building.name}</small>`;
      div.addEventListener('click', () => {
        openDrawer(h.building.id);
        jumpToItem(h.building.id, h.teacher.room);
        results.hidden = true;
      });
    }
    results.appendChild(div);
  });
}

// Close dropdown on outside click / Esc / scroll
document.addEventListener('click', (e) => {
  const within = e.target.closest('.search');
  if (!within) results.hidden = true;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') results.hidden = true;
});
window.addEventListener('scroll', () => {
  if (!results.hidden) results.hidden = true;
}, { passive: true });

function jumpToItem(buildingId, label) {
  const b = DATA.buildings[buildingId];
  if (!b) return;
  // Open the floor that contains the label
  const floorIdx = b.floors.findIndex(f => f.items.some(it => it.label === label));
  if (floorIdx >= 0) {
    const dets = $$('#floors details');
    dets.forEach((d, i) => d.open = i === floorIdx);
    const targetRow = $$('#floors .room').find(r => r.textContent.includes(label));
    if (targetRow) {
      targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetRow.classList.add('pulse');
      setTimeout(() => targetRow.classList.remove('pulse'), 800);
    }
  }
  setHash({ building: buildingId, q: encodeURIComponent(label) });
}

// ---------------------- Tabs (Notices/Events) ----------------------
$$('.tab').forEach(tab => tab.addEventListener('click', e => {
  $$('.tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  const target = tab.dataset.tab;
  $('#tab-notices').hidden = target !== 'notices';
  $('#tab-events').hidden = target !== 'events';
}));

// ---------------------- Export (Print / PDF) ----------------------
document.getElementById('dlExport').addEventListener('click', () => {
  window.print();
});

// ---------------------- Copy deep link ----------------------
document.getElementById('copyLink').addEventListener('click', () => {
  navigator.clipboard.writeText(location.href).then(() => {
    alert('Link copied to clipboard!');
  });
});

// ---------------------- Deep links on load ----------------------
function initFromURL() {
  const b = getHash('building');
  const q = getHash('q');
  if (b) { openDrawer(b); }
  if (b && q) { jumpToItem(b, decodeURIComponent(q)); }
}

// ---------------------- Small polish ----------------------
document.getElementById('year').textContent = new Date().getFullYear();

// Highlight pulses
const stylePulse = document.createElement('style');
stylePulse.textContent = `
  .focusPulse rect { animation: glow .8s ease; }
  .pulse { animation: rowPulse .8s ease; }
  @keyframes glow { 0%{ filter: drop-shadow(0 0 0 rgba(93,214,255,.0)); } 50%{ filter: drop-shadow(0 0 18px rgba(93,214,255,.8)); } 100%{ filter: drop-shadow(0 0 0 rgba(93,214,255,.0)); } }
  @keyframes rowPulse { 0%{ box-shadow: 0 0 0 rgba(93,214,255,0); } 50%{ box-shadow: 0 0 0 4px rgba(93,214,255,.25); } 100%{ box-shadow: 0 0 0 rgba(93,214,255,0); } }
  @media print {
    header, .legend, .tabs, #copyLink, #dlExport { display: none !important; }
    body { background: #fff; color:#000; }
    .card, .drawer { box-shadow: none !important; background: #fff !important; border-color:#000 !important; }
    .btn, .pill { border-color:#000 !important; }
    svg#campus { border-color:#000 !important; background:#fff !important; }
  }
`;
document.head.appendChild(stylePulse);

// Initialize
initFromURL();
