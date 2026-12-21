// ============================================================================
// FC Mobile PlayStyles - Interactive Football Pitch Squad Builder
// ============================================================================
(function () {
    'use strict';

    const STORAGE_KEY = 'fcm-squad-builder-v1';
    const MAX_PER_SLOT = 3;
    const TIER_ORDER = { S: 0, A: 1, B: 2, C: 3, D: 4, SPECIAL: 5 };
    const LEVEL_LABELS = { 1: 'Silver', 2: 'Gold', 3: 'Violet' };

    const ROLE_META = {
        ST:  { label: 'Striker', group: 'att', recKey: 'ST' },
        LW:  { label: 'Left Winger', group: 'att', recKey: 'LW' },
        RW:  { label: 'Right Winger', group: 'att', recKey: 'RW' },
        CAM: { label: 'Attacking Midfield', group: 'mid', recKey: 'CAM' },
        CM:  { label: 'Central Midfield', group: 'mid', recKey: 'CM' },
        LM:  { label: 'Left Midfield', group: 'mid', recKey: 'LM' },
        RM:  { label: 'Right Midfield', group: 'mid', recKey: 'RM' },
        CDM: { label: 'Defensive Midfield', group: 'mid', recKey: 'CDM' },
        LB:  { label: 'Left-Back', group: 'def', recKey: 'LB' },
        RB:  { label: 'Right-Back', group: 'def', recKey: 'RB' },
        LWB: { label: 'Left Wing-Back', group: 'def', recKey: 'LB' },
        RWB: { label: 'Right Wing-Back', group: 'def', recKey: 'RB' },
        CB:  { label: 'Center-Back', group: 'def', recKey: 'CB' },
        GK:  { label: 'Goalkeeper', group: 'gk', recKey: 'GK' }
    };

    const RECOMMENDED_COMBOS = {
        LW:  ['Trickster', 'Rapid', 'Finesse Expert'],
        RW:  ['Trickster', 'Rapid', 'Finesse Expert'],
        ST:  ['Finesse Expert', 'Rapid', 'Clinical Finisher'],
        CAM: ['Power Shot', 'Finesse Expert', 'Incisive Through Pass'],
        CM:  ['Tiki Taka', 'Bullet Pass', 'Relentless'],
        LM:  ['Accelerator', 'Rapid', 'Whipped Cross'],
        RM:  ['Accelerator', 'Rapid', 'Whipped Cross'],
        CDM: ['Anticipate', 'Bruiser', 'Relentless'],
        CB:  ['Anticipate', 'Bruiser', 'Precision Header'],
        LB:  ['Accelerator', 'Anticipate', 'Relentless'],
        RB:  ['Accelerator', 'Anticipate', 'Relentless'],
        LWB: ['Accelerator', 'Anticipate', 'Relentless'],
        RWB: ['Accelerator', 'Anticipate', 'Relentless'],
        GK:  ['Deflector', 'Rush Out']
    };

    const SHORT_NAMES = {
        'Finesse Expert': 'Finesse',
        'Clinical Finisher': 'Clinical',
        'Power Shot': 'Power Shot',
        'Penalty Expert': 'Penalty',
        'Chip Shot': 'Chip Shot',
        'Dead Ball': 'Dead Ball',
        'Trickster': 'Trickster',
        'Rapid': 'Rapid',
        'Tiki Taka': 'Tiki Taka',
        'Bullet Pass': 'Bullet Pass',
        'Whipped Cross': 'Whipped',
        'Incisive Through Pass': 'Incisive',
        'Driven Lob Through': 'Lob Thru',
        'Anticipate': 'Anticipate',
        'Guardian': 'Guardian',
        'Slide Tackle': 'Slide',
        'Accelerator': 'Accel',
        'Relentless': 'Relentless',
        'Bruiser': 'Bruiser',
        'Precision Header': 'Header',
        'Deflector': 'Deflector',
        'Rush Out': 'Rush Out'
    };

    const FORMATIONS = {
        '4-3-3 Attack': [
            { id: 'lw', pos: 'LW', x: 18, y: 16 },
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'rw', pos: 'RW', x: 82, y: 16 },
            { id: 'cam', pos: 'CAM', x: 50, y: 34 },
            { id: 'lcm', pos: 'CM', x: 26, y: 48 },
            { id: 'rcm', pos: 'CM', x: 74, y: 48 },
            { id: 'lb', pos: 'LB', x: 13, y: 69 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 72 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 72 },
            { id: 'rb', pos: 'RB', x: 87, y: 69 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-3-3 Holding': [
            { id: 'lw', pos: 'LW', x: 18, y: 16 },
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'rw', pos: 'RW', x: 82, y: 16 },
            { id: 'lcm', pos: 'CM', x: 26, y: 38 },
            { id: 'rcm', pos: 'CM', x: 74, y: 38 },
            { id: 'cdm', pos: 'CDM', x: 50, y: 52 },
            { id: 'lb', pos: 'LB', x: 13, y: 69 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 72 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 72 },
            { id: 'rb', pos: 'RB', x: 87, y: 69 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-3-3 Flat': [
            { id: 'lw', pos: 'LW', x: 18, y: 16 },
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'rw', pos: 'RW', x: 82, y: 16 },
            { id: 'lcm', pos: 'CM', x: 22, y: 44 },
            { id: 'cm', pos: 'CM', x: 50, y: 46 },
            { id: 'rcm', pos: 'CM', x: 78, y: 44 },
            { id: 'lb', pos: 'LB', x: 13, y: 69 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 72 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 72 },
            { id: 'rb', pos: 'RB', x: 87, y: 69 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-2-4': [
            { id: 'lw', pos: 'LW', x: 14, y: 17 },
            { id: 'lst', pos: 'ST', x: 38, y: 11 },
            { id: 'rst', pos: 'ST', x: 62, y: 11 },
            { id: 'rw', pos: 'RW', x: 86, y: 17 },
            { id: 'lcm', pos: 'CM', x: 34, y: 45 },
            { id: 'rcm', pos: 'CM', x: 66, y: 45 },
            { id: 'lb', pos: 'LB', x: 13, y: 69 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 72 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 72 },
            { id: 'rb', pos: 'RB', x: 87, y: 69 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-1-2-1-2 Narrow': [
            { id: 'lst', pos: 'ST', x: 36, y: 12 },
            { id: 'rst', pos: 'ST', x: 64, y: 12 },
            { id: 'cam', pos: 'CAM', x: 50, y: 29 },
            { id: 'lcm', pos: 'CM', x: 25, y: 43 },
            { id: 'rcm', pos: 'CM', x: 75, y: 43 },
            { id: 'cdm', pos: 'CDM', x: 50, y: 55 },
            { id: 'lb', pos: 'LB', x: 13, y: 70 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 73 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 73 },
            { id: 'rb', pos: 'RB', x: 87, y: 70 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-1-2-1-2 Wide': [
            { id: 'lst', pos: 'ST', x: 36, y: 12 },
            { id: 'rst', pos: 'ST', x: 64, y: 12 },
            { id: 'cam', pos: 'CAM', x: 50, y: 29 },
            { id: 'lm', pos: 'LM', x: 14, y: 44 },
            { id: 'rm', pos: 'RM', x: 86, y: 44 },
            { id: 'cdm', pos: 'CDM', x: 50, y: 55 },
            { id: 'lb', pos: 'LB', x: 13, y: 70 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 73 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 73 },
            { id: 'rb', pos: 'RB', x: 87, y: 70 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-2-3-1 Narrow': [
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'lcam', pos: 'CAM', x: 21, y: 31 },
            { id: 'cam', pos: 'CAM', x: 50, y: 29 },
            { id: 'rcam', pos: 'CAM', x: 79, y: 31 },
            { id: 'lcdm', pos: 'CDM', x: 35, y: 51 },
            { id: 'rcdm', pos: 'CDM', x: 65, y: 51 },
            { id: 'lb', pos: 'LB', x: 13, y: 70 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 73 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 73 },
            { id: 'rb', pos: 'RB', x: 87, y: 70 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-2-3-1 Wide': [
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'lm', pos: 'LM', x: 15, y: 32 },
            { id: 'cam', pos: 'CAM', x: 50, y: 30 },
            { id: 'rm', pos: 'RM', x: 85, y: 32 },
            { id: 'lcdm', pos: 'CDM', x: 35, y: 51 },
            { id: 'rcdm', pos: 'CDM', x: 65, y: 51 },
            { id: 'lb', pos: 'LB', x: 13, y: 70 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 73 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 73 },
            { id: 'rb', pos: 'RB', x: 87, y: 70 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '4-4-2 Flat': [
            { id: 'lst', pos: 'ST', x: 36, y: 13 },
            { id: 'rst', pos: 'ST', x: 64, y: 13 },
            { id: 'lm', pos: 'LM', x: 13, y: 43 },
            { id: 'lcm', pos: 'CM', x: 37.5, y: 46 },
            { id: 'rcm', pos: 'CM', x: 62.5, y: 46 },
            { id: 'rm', pos: 'RM', x: 87, y: 43 },
            { id: 'lb', pos: 'LB', x: 13, y: 69 },
            { id: 'lcb', pos: 'CB', x: 37.5, y: 72 },
            { id: 'rcb', pos: 'CB', x: 62.5, y: 72 },
            { id: 'rb', pos: 'RB', x: 87, y: 69 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '3-5-2': [
            { id: 'lst', pos: 'ST', x: 36, y: 12 },
            { id: 'rst', pos: 'ST', x: 64, y: 12 },
            { id: 'cam', pos: 'CAM', x: 50, y: 30 },
            { id: 'lm', pos: 'LM', x: 14, y: 45 },
            { id: 'lcdm', pos: 'CDM', x: 36, y: 52 },
            { id: 'rcdm', pos: 'CDM', x: 64, y: 52 },
            { id: 'rm', pos: 'RM', x: 86, y: 45 },
            { id: 'lcb', pos: 'CB', x: 24, y: 72 },
            { id: 'cb', pos: 'CB', x: 50, y: 74 },
            { id: 'rcb', pos: 'CB', x: 76, y: 72 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '3-4-3 Diamond': [
            { id: 'lw', pos: 'LW', x: 18, y: 15 },
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'rw', pos: 'RW', x: 82, y: 15 },
            { id: 'cam', pos: 'CAM', x: 50, y: 31 },
            { id: 'lm', pos: 'LM', x: 14, y: 45 },
            { id: 'rm', pos: 'RM', x: 86, y: 45 },
            { id: 'cdm', pos: 'CDM', x: 50, y: 56 },
            { id: 'lcb', pos: 'CB', x: 24, y: 72 },
            { id: 'cb', pos: 'CB', x: 50, y: 74 },
            { id: 'rcb', pos: 'CB', x: 76, y: 72 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ],
        '5-2-2-1': [
            { id: 'lw', pos: 'LW', x: 20, y: 15 },
            { id: 'st', pos: 'ST', x: 50, y: 11 },
            { id: 'rw', pos: 'RW', x: 80, y: 15 },
            { id: 'lcm', pos: 'CM', x: 35, y: 43 },
            { id: 'rcm', pos: 'CM', x: 65, y: 43 },
            { id: 'lwb', pos: 'LWB', x: 10, y: 63 },
            { id: 'lcb', pos: 'CB', x: 29.5, y: 72 },
            { id: 'cb', pos: 'CB', x: 50, y: 74 },
            { id: 'rcb', pos: 'CB', x: 70.5, y: 72 },
            { id: 'rwb', pos: 'RWB', x: 90, y: 63 },
            { id: 'gk', pos: 'GK', x: 50, y: 89 }
        ]
    };

    const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);

    const tUi = text => window.translatePlaystyleUi ? window.translatePlaystyleUi(text) : text;

    function buildPlaystyleMaps() {
        const list = Array.isArray(window.playstylesData) ? window.playstylesData : (typeof playstylesData !== 'undefined' ? playstylesData : []);
        const bySlug = new Map();
        const byName = new Map();
        list.forEach(ps => {
            const slug = getPlaystyleSlug(ps.name);
            bySlug.set(slug, ps);
            byName.set(normalizeText(ps.name), ps);
        });
        return { list, bySlug, byName };
    }

    function createRecommendedSlots(formationName, byName, defaultLevel) {
        const def = FORMATIONS[formationName];
        return def.map(slot => {
            const recNames = RECOMMENDED_COMBOS[slot.pos] || [];
            return recNames
                .slice(0, MAX_PER_SLOT)
                .map(name => byName.get(normalizeText(name)))
                .filter(Boolean)
                .map(ps => ({ slug: getPlaystyleSlug(ps.name), level: defaultLevel }));
        });
    }

    function loadState(bySlug, byName) {
        const fallbackFormation = '4-3-3 Attack';
        const defaults = {
            formation: fallbackFormation,
            teamName: '',
            defaultLevel: 2,
            showNames: true,
            slots: createRecommendedSlots(fallbackFormation, byName, 2)
        };
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaults;
            const parsed = JSON.parse(raw);
            const formation = FORMATIONS[parsed.formation] ? parsed.formation : fallbackFormation;
            const defaultLevel = [1, 2, 3].includes(Number(parsed.defaultLevel)) ? Number(parsed.defaultLevel) : 2;
            const showNames = typeof parsed.showNames === 'boolean' ? parsed.showNames : true;
            const teamName = typeof parsed.teamName === 'string' ? parsed.teamName.slice(0, 36) : '';
            const rawSlots = Array.isArray(parsed.slots) ? parsed.slots : [];
            const slots = FORMATIONS[formation].map((_, idx) => {
                const items = Array.isArray(rawSlots[idx]) ? rawSlots[idx] : [];
                const seen = new Set();
                const cleaned = [];
                for (const entry of items) {
                    if (cleaned.length >= MAX_PER_SLOT) break;
                    const slug = typeof entry === 'string' ? entry : (entry && entry.slug);
                    const lvl = (entry && [1, 2, 3].includes(Number(entry.level))) ? Number(entry.level) : defaultLevel;
                    if (slug && bySlug.has(slug) && !seen.has(slug)) {
                        seen.add(slug);
                        cleaned.push({ slug, level: lvl });
                    }
                }
                return cleaned;
            });
            return { formation, teamName, defaultLevel, showNames, slots };
        } catch (e) {
            return defaults;
        }
    }

    function saveState(state) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            // Storage may be blocked in strict private modes.
        }
    }

    function getShortName(name) {
        return SHORT_NAMES[name] || name;
    }

    function getRecommendedSet(pos) {
        const meta = ROLE_META[pos] || { recKey: pos };
        const names = RECOMMENDED_COMBOS[meta.recKey] || [];
        return new Set(names.map(normalizeText));
    }

    function getRoleLabel(pos) {
        return (ROLE_META[pos] && ROLE_META[pos].label) || pos;
    }

    function getRoleGroup(pos) {
        return (ROLE_META[pos] && ROLE_META[pos].group) || 'mid';
    }

    function getTeamDisplayName(state) {
        const trimmed = (state.teamName || '').trim();
        return trimmed || tUi('My FC Mobile Squad');
    }

    function computeRowDensity(formationSlots) {
        const counts = formationSlots.map(() => 1);
        for (let i = 0; i < formationSlots.length; i++) {
            let nearby = 0;
            for (let j = 0; j < formationSlots.length; j++) {
                if (Math.abs(formationSlots[i].y - formationSlots[j].y) <= 13) {
                    nearby++;
                }
            }
            counts[i] = nearby;
        }
        return counts;
    }

    function initNavigationChrome() {
        const nav = document.getElementById('stickyNav');
        const navToggle = nav && nav.querySelector('.mobile-nav-toggle');
        if (nav && navToggle) {
            const setMenuOpen = open => {
                nav.classList.toggle('menu-open', open);
                navToggle.setAttribute('aria-expanded', String(open));
                navToggle.setAttribute('aria-label', open ? 'Close section navigation' : 'Open section navigation');
            };
            navToggle.addEventListener('click', () => {
                setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
            });
            nav.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
            document.addEventListener('click', event => {
                if (!nav.contains(event.target)) setMenuOpen(false);
            });
            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
                    setMenuOpen(false);
                    navToggle.focus();
                }
            });
        }

        const headerEl = document.querySelector('header');
        if (nav && headerEl) {
            window.addEventListener('scroll', () => {
                const headerBottom = headerEl.offsetTop + headerEl.offsetHeight;
                nav.classList.toggle('visible', window.scrollY > headerBottom);
            }, { passive: true });
        }

        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                backToTop.classList.toggle('visible', window.scrollY > 500);
            }, { passive: true });
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    function initSquadBuilder() {
        const pitchNodesEl = document.getElementById('pitchNodes');
        if (!pitchNodesEl) return;

        initNavigationChrome();

        const { list: allStyles, bySlug, byName } = buildPlaystyleMaps();
        let state = loadState(bySlug, byName);
        let editingSlot = -1;
        let pickerCategory = 'ALL';

        const formationSelect = document.getElementById('formationSelect');
        const squadNameInput = document.getElementById('squadNameInput');
        const levelSwitch = document.querySelector('.squad-level-switch');
        const autoFillBtn = document.getElementById('autoFillMetaBtn');
        const clearSquadBtn = document.getElementById('clearSquadBtn');
        const toggleNamesBtn = document.getElementById('toggleNamesBtn');
        const downloadBtn = document.getElementById('downloadSquadBtn');
        const downloadBtnText = document.getElementById('downloadBtnText');
        const exportStatus = document.getElementById('exportStatus');

        const pitchEl = document.getElementById('squadPitch');
        const pitchTeamTitle = document.getElementById('pitchTeamTitle');
        const pitchFormationBadge = document.getElementById('pitchFormationBadge');
        const pitchFilledNum = document.getElementById('pitchFilledNum');

        const summaryPositions = document.getElementById('summaryPositions');
        const summaryTotal = document.getElementById('summaryTotal');
        const summaryTierPills = document.getElementById('summaryTierPills');

        const picker = document.getElementById('squadPicker');
        const pickerTitle = document.getElementById('squadPickerTitle');
        const pickerCount = document.getElementById('squadPickerCount');
        const closePickerBtn = document.getElementById('closeSquadPicker');
        const selectedBar = document.getElementById('squadSelectedBar');
        const pickerUseRecommended = document.getElementById('pickerUseRecommended');
        const pickerClearPos = document.getElementById('pickerClearPos');
        const pickerSearch = document.getElementById('squadStyleSearch');
        const pickerCategoryTabs = document.getElementById('squadCategoryTabs');
        const pickerOptions = document.getElementById('squadPickerOptions');
        const pickerDoneBtn = document.getElementById('squadPickerDone');

        // Populate formation select
        Object.keys(FORMATIONS).forEach(name => {
            const opt = document.createElement('option');
            opt.value = name;
            opt.textContent = name;
            formationSelect.appendChild(opt);
        });
        formationSelect.value = state.formation;
        squadNameInput.value = state.teamName;

        const checkedLevelRadio = levelSwitch.querySelector(`input[value="${state.defaultLevel}"]`);
        if (checkedLevelRadio) checkedLevelRadio.checked = true;

        function syncToggleNamesButton() {
            pitchEl.classList.toggle('hide-names', !state.showNames);
            toggleNamesBtn.classList.toggle('active', state.showNames);
            toggleNamesBtn.setAttribute('aria-pressed', String(state.showNames));
        }

        function renderSummary() {
            let filledPositions = 0;
            let totalTraits = 0;
            const tierCounts = { S: 0, A: 0, B: 0, C: 0, D: 0 };

            state.slots.forEach(items => {
                if (items.length > 0) filledPositions++;
                items.forEach(entry => {
                    const ps = bySlug.get(entry.slug);
                    if (!ps) return;
                    totalTraits++;
                    if (Object.prototype.hasOwnProperty.call(tierCounts, ps.tier)) {
                        tierCounts[ps.tier]++;
                    }
                });
            });

            if (pitchFilledNum) pitchFilledNum.textContent = String(filledPositions);
            if (summaryPositions) summaryPositions.textContent = String(filledPositions);
            if (summaryTotal) summaryTotal.textContent = String(totalTraits);

            if (summaryTierPills) {
                summaryTierPills.innerHTML = ['S', 'A', 'B', 'C', 'D'].map(tier => {
                    const count = tierCounts[tier];
                    return `<span class="squad-tier-stat${count === 0 ? ' is-zero' : ''}"><span class="badge-tier tier-${tier}">${tier}</span><strong>${count}</strong></span>`;
                }).join('');
            }
        }

        function renderPitch() {
            const formationSlots = FORMATIONS[state.formation];
            const densities = computeRowDensity(formationSlots);

            pitchTeamTitle.textContent = getTeamDisplayName(state);
            pitchFormationBadge.textContent = state.formation;
            syncToggleNamesButton();

            pitchNodesEl.innerHTML = formationSlots.map((slot, idx) => {
                const items = state.slots[idx] || [];
                const group = getRoleGroup(slot.pos);
                const count = items.length;
                const denseClass = densities[idx] >= 5 ? ' is-ultra-dense' : (densities[idx] >= 4 ? ' is-dense' : '');
                const namesLabel = items.map(e => {
                    const ps = bySlug.get(e.slug);
                    return ps ? `${ps.name} (${LEVEL_LABELS[e.level]})` : '';
                }).filter(Boolean).join(', ');
                const ariaLabel = count > 0
                    ? `${slot.pos} (${getRoleLabel(slot.pos)}): ${namesLabel}. Tap to edit.`
                    : `${slot.pos} (${getRoleLabel(slot.pos)}): empty. Tap to add PlayStyles.`;

                const bodyHtml = count === 0
                    ? `<span class="pitch-add-cta" aria-hidden="true">+</span>`
                    : `<span class="pitch-node-styles">${items.map(entry => {
                        const ps = bySlug.get(entry.slug);
                        if (!ps) return '';
                        const src = `../assets/${ps.imgBase}_${entry.level}.png`;
                        return `<span class="pitch-style-chip">
                            <img class="pitch-style-icon" src="${src}" alt="${escapeHtml(ps.name)}" loading="eager">
                            <span class="pitch-style-name">${escapeHtml(getShortName(ps.name))}</span>
                        </span>`;
                    }).join('')}</span>`;

                return `<button type="button" class="pitch-node role-${group}${denseClass}" data-slot-index="${idx}" data-count="${count}" style="left: ${slot.x}%; top: ${slot.y}%;" aria-label="${escapeHtml(ariaLabel)}">
                    <span class="pitch-pos-badge">${escapeHtml(slot.pos)}</span>
                    ${bodyHtml}
                </button>`;
            }).join('');

            renderSummary();
        }

        function switchFormation(nextFormation) {
            if (!FORMATIONS[nextFormation] || nextFormation === state.formation) return;
            const oldSlots = FORMATIONS[state.formation];
            const pool = new Map();

            oldSlots.forEach((slot, idx) => {
                const items = state.slots[idx];
                if (items && items.length > 0) {
                    if (!pool.has(slot.pos)) pool.set(slot.pos, []);
                    pool.get(slot.pos).push(items.map(entry => ({ ...entry })));
                }
            });

            const newSlots = FORMATIONS[nextFormation].map(slot => {
                const exactQueue = pool.get(slot.pos);
                if (exactQueue && exactQueue.length > 0) return exactQueue.shift();
                return [];
            });

            // Carry over WB <-> FB when switching between 4-back and 5-back
            const wingPairs = [['LWB', 'LB'], ['RWB', 'RB']];
            FORMATIONS[nextFormation].forEach((slot, idx) => {
                if (newSlots[idx].length > 0) return;
                for (const [a, b] of wingPairs) {
                    const altPos = slot.pos === a ? b : (slot.pos === b ? a : null);
                    if (altPos) {
                        const altQueue = pool.get(altPos);
                        if (altQueue && altQueue.length > 0) {
                            newSlots[idx] = altQueue.shift();
                            break;
                        }
                    }
                }
            });

            state.formation = nextFormation;
            state.slots = newSlots;
            saveState(state);
            renderPitch();
        }

        function renderSelectedBar() {
            const items = state.slots[editingSlot] || [];
            pickerCount.textContent = `${items.length} / ${MAX_PER_SLOT}`;

            // Never render empty placeholder slots
            if (items.length === 0) {
                selectedBar.hidden = true;
                selectedBar.innerHTML = '';
                return;
            }

            selectedBar.hidden = false;
            selectedBar.innerHTML = items.map((entry, idx) => {
                const ps = bySlug.get(entry.slug);
                if (!ps) return '';
                const lvlName = LEVEL_LABELS[entry.level] || 'Gold';
                return `<div class="squad-selected-chip">
                    <img src="../assets/${ps.imgBase}_${entry.level}.png" alt="">
                    <span class="squad-selected-name">${escapeHtml(ps.name)}</span>
                    <button type="button" class="squad-chip-lvl chip-lvl-${entry.level}" data-cycle-idx="${idx}" title="Click to change level">${lvlName}</button>
                    <button type="button" class="squad-chip-remove" data-remove-idx="${idx}" aria-label="Remove ${escapeHtml(ps.name)}">&times;</button>
                </div>`;
            }).join('');
        }

        function renderPickerOptions() {
            const slotDef = FORMATIONS[state.formation][editingSlot];
            const recSet = getRecommendedSet(slotDef.pos);
            const selectedItems = state.slots[editingSlot] || [];
            const selectedSlugs = new Set(selectedItems.map(e => e.slug));
            const isFull = selectedItems.length >= MAX_PER_SLOT;
            const query = normalizeText(pickerSearch.value);

            const filtered = allStyles.filter(ps => {
                const isRec = recSet.has(normalizeText(ps.name));
                if (pickerCategory === 'RECOMMENDED' && !isRec) return false;
                if (pickerCategory !== 'ALL' && pickerCategory !== 'RECOMMENDED' && ps.category !== pickerCategory) return false;
                if (!query) return true;
                const locCat = window.getPlaystyleLocaleCategory ? window.getPlaystyleLocaleCategory(ps.category) : ps.category;
                return normalizeText(`${ps.name} ${ps.category} ${locCat}`).includes(query);
            });

            filtered.sort((a, b) => {
                const aRec = recSet.has(normalizeText(a.name)) ? 0 : 1;
                const bRec = recSet.has(normalizeText(b.name)) ? 0 : 1;
                if (aRec !== bRec) return aRec - bRec;
                const aTier = TIER_ORDER[a.tier] ?? 9;
                const bTier = TIER_ORDER[b.tier] ?? 9;
                if (aTier !== bTier) return aTier - bTier;
                return a.name.localeCompare(b.name);
            });

            if (filtered.length === 0) {
                pickerOptions.innerHTML = `<p role="status" class="squad-picker-empty">${escapeHtml(tUi('No matching PlayStyles. Try another name or category.'))}</p>`;
                return;
            }

            pickerOptions.innerHTML = filtered.map(ps => {
                const slug = getPlaystyleSlug(ps.name);
                const selectedEntry = selectedItems.find(e => e.slug === slug);
                const isSelected = selectedSlugs.has(slug);
                const isRec = recSet.has(normalizeText(ps.name));
                const iconLvl = selectedEntry ? selectedEntry.level : state.defaultLevel;
                const disabled = !isSelected && isFull;
                const note = isSelected ? tUi('Selected') : (isFull ? tUi('Max 3') : `${ps.tier}-Tier`);
                const recBadge = isRec ? `<span class="choice-rec">${escapeHtml(tUi('Best fit'))}</span>` : '';

                return `<button type="button" data-style="${slug}" class="${isSelected ? 'is-selected' : ''}" ${disabled ? 'disabled' : ''}>
                    <img src="../assets/${ps.imgBase}_${iconLvl}.png" alt="">
                    <span class="squad-option-copy">
                        <strong>${escapeHtml(ps.name)} ${recBadge}</strong>
                        <small>${escapeHtml(ps.category)}</small>
                    </span>
                    <span class="choice-note">${escapeHtml(note)}</span>
                </button>`;
            }).join('');
        }

        function openPicker(slotIndex) {
            editingSlot = slotIndex;
            const slotDef = FORMATIONS[state.formation][slotIndex];
            pickerTitle.textContent = `${slotDef.pos} — ${getRoleLabel(slotDef.pos)}`;
            pickerSearch.value = '';
            pickerCategory = 'ALL';
            pickerCategoryTabs.querySelectorAll('.btn-filter').forEach(btn => {
                const active = btn.dataset.pickerCat === 'ALL';
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            renderSelectedBar();
            renderPickerOptions();
            picker.showModal();
            pickerSearch.focus();
        }

        function updateSlotAndRefresh() {
            saveState(state);
            renderPitch();
            renderSelectedBar();
            renderPickerOptions();
        }

        // Event Bindings
        pitchNodesEl.addEventListener('click', event => {
            const node = event.target.closest('.pitch-node[data-slot-index]');
            if (!node) return;
            openPicker(Number(node.dataset.slotIndex));
        });

        formationSelect.addEventListener('change', event => {
            switchFormation(event.target.value);
        });

        squadNameInput.addEventListener('input', event => {
            state.teamName = event.target.value.slice(0, 36);
            pitchTeamTitle.textContent = getTeamDisplayName(state);
            saveState(state);
        });

        levelSwitch.addEventListener('change', event => {
            const nextLevel = Number(event.target.value);
            if (![1, 2, 3].includes(nextLevel)) return;
            state.defaultLevel = nextLevel;
            state.slots = state.slots.map(items => items.map(entry => ({ ...entry, level: nextLevel })));
            saveState(state);
            renderPitch();
        });

        autoFillBtn.addEventListener('click', () => {
            state.slots = createRecommendedSlots(state.formation, byName, state.defaultLevel);
            saveState(state);
            renderPitch();
        });

        clearSquadBtn.addEventListener('click', () => {
            state.slots = FORMATIONS[state.formation].map(() => []);
            saveState(state);
            renderPitch();
        });

        toggleNamesBtn.addEventListener('click', () => {
            state.showNames = !state.showNames;
            syncToggleNamesButton();
            saveState(state);
        });

        closePickerBtn.addEventListener('click', () => picker.close());
        pickerDoneBtn.addEventListener('click', () => picker.close());

        // Close when clicking the backdrop outside dialog card
        picker.addEventListener('click', event => {
            if (event.target === picker) picker.close();
        });

        picker.addEventListener('close', () => {
            if (editingSlot >= 0) {
                const targetNode = pitchNodesEl.querySelector(`.pitch-node[data-slot-index="${editingSlot}"]`);
                if (targetNode) targetNode.focus();
            }
        });

        pickerSearch.addEventListener('input', renderPickerOptions);

        pickerCategoryTabs.addEventListener('click', event => {
            const btn = event.target.closest('[data-picker-cat]');
            if (!btn) return;
            pickerCategory = btn.dataset.pickerCat;
            pickerCategoryTabs.querySelectorAll('.btn-filter').forEach(item => {
                const active = item === btn;
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
            });
            renderPickerOptions();
        });

        pickerOptions.addEventListener('click', event => {
            const btn = event.target.closest('button[data-style]');
            if (!btn || btn.disabled || editingSlot < 0) return;
            const slug = btn.dataset.style;
            const items = state.slots[editingSlot];
            const existingIdx = items.findIndex(e => e.slug === slug);
            if (existingIdx >= 0) {
                items.splice(existingIdx, 1);
            } else if (items.length < MAX_PER_SLOT) {
                items.push({ slug, level: state.defaultLevel });
            }
            updateSlotAndRefresh();
        });

        selectedBar.addEventListener('click', event => {
            const removeBtn = event.target.closest('[data-remove-idx]');
            if (removeBtn && editingSlot >= 0) {
                state.slots[editingSlot].splice(Number(removeBtn.dataset.removeIdx), 1);
                updateSlotAndRefresh();
                return;
            }
            const cycleBtn = event.target.closest('[data-cycle-idx]');
            if (cycleBtn && editingSlot >= 0) {
                const entry = state.slots[editingSlot][Number(cycleBtn.dataset.cycleIdx)];
                if (entry) {
                    entry.level = (entry.level % 3) + 1;
                    updateSlotAndRefresh();
                }
            }
        });

        pickerUseRecommended.addEventListener('click', () => {
            if (editingSlot < 0) return;
            const slotDef = FORMATIONS[state.formation][editingSlot];
            const recNames = RECOMMENDED_COMBOS[slotDef.pos] || [];
            state.slots[editingSlot] = recNames
                .slice(0, MAX_PER_SLOT)
                .map(name => byName.get(normalizeText(name)))
                .filter(Boolean)
                .map(ps => ({ slug: getPlaystyleSlug(ps.name), level: state.defaultLevel }));
            updateSlotAndRefresh();
        });

        pickerClearPos.addEventListener('click', () => {
            if (editingSlot < 0) return;
            state.slots[editingSlot] = [];
            updateSlotAndRefresh();
        });

        // ── High-Resolution Canvas PNG Exporter ──
        function roundRectPath(ctx, x, y, w, h, r) {
            const radius = Math.min(r, w / 2, h / 2);
            ctx.beginPath();
            ctx.moveTo(x + radius, y);
            ctx.arcTo(x + w, y, x + w, y + h, radius);
            ctx.arcTo(x + w, y + h, x, y + h, radius);
            ctx.arcTo(x, y + h, x, y, radius);
            ctx.arcTo(x, y, x + w, y, radius);
            ctx.closePath();
        }

        function pentagonPath(ctx, cx, cy, size) {
            const topW = size * 0.66;
            const midW = size * 0.94;
            const topY = cy - size * 0.44;
            const midY = cy - size * 0.04;
            const botY = cy + size * 0.48;
            ctx.beginPath();
            ctx.moveTo(cx - topW / 2, topY);
            ctx.lineTo(cx + topW / 2, topY);
            ctx.lineTo(cx + midW / 2, midY);
            ctx.lineTo(cx, botY);
            ctx.lineTo(cx - midW / 2, midY);
            ctx.closePath();
        }

        function loadImage(src) {
            return new Promise(resolve => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = () => resolve(null);
                img.src = src;
            });
        }

        function createMetallicBadgeCanvas(glyphImg, level, size) {
            const c = document.createElement('canvas');
            c.width = size;
            c.height = size;
            const g = c.getContext('2d');
            const cx = size / 2;
            const cy = size / 2;

            const palettes = {
                1: { top: '#f8fafc', mid: '#cbd5e1', bot: '#64748b', stroke: '#e2e8f0', rim: '#475569' },
                2: { top: '#fef08a', mid: '#f5b82e', bot: '#b47408', stroke: '#fef9c3', rim: '#784204' },
                3: { top: '#f3e8ff', mid: '#b066f5', bot: '#6b21a8', stroke: '#e9d5ff', rim: '#4c1d95' }
            };
            const pal = palettes[level] || palettes[2];

            // Outer metallic shield
            pentagonPath(g, cx, cy, size * 0.92);
            const grad = g.createLinearGradient(0, cy - size * 0.45, 0, cy + size * 0.48);
            grad.addColorStop(0, pal.top);
            grad.addColorStop(0.5, pal.mid);
            grad.addColorStop(1, pal.bot);
            g.fillStyle = grad;
            g.fill();
            g.lineWidth = Math.max(2, size * 0.025);
            g.strokeStyle = pal.rim;
            g.stroke();

            // Inner bevel sheen
            pentagonPath(g, cx, cy, size * 0.82);
            g.lineWidth = Math.max(1.5, size * 0.018);
            g.strokeStyle = pal.stroke;
            g.stroke();

            // Composite black-line PlayStyle glyph inside the shield using multiply
            // on this isolated offscreen canvas so it never darkens the pitch behind it.
            if (glyphImg) {
                g.save();
                pentagonPath(g, cx, cy, size * 0.78);
                g.clip();
                g.globalCompositeOperation = 'multiply';
                const drawSize = size * 0.76;
                g.drawImage(glyphImg, cx - drawSize / 2, cy - drawSize / 2, drawSize, drawSize);
                g.restore();
            }

            return c;
        }

        async function buildExportCanvas(useEmbeddedFallback) {
            const W = 1400;
            const H = 1820;
            const canvas = document.createElement('canvas');
            canvas.width = W;
            canvas.height = H;
            const ctx = canvas.getContext('2d');
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';

            // 1. Background
            const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
            if (isLight) {
                bgGrad.addColorStop(0, '#eef3f8');
                bgGrad.addColorStop(1, '#dce5ef');
            } else {
                bgGrad.addColorStop(0, '#050811');
                bgGrad.addColorStop(1, '#09111f');
            }
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, W, H);

            // Ambient radial glows
            const glowLeft = ctx.createRadialGradient(220, 220, 10, 220, 220, 560);
            glowLeft.addColorStop(0, isLight ? 'rgba(5, 150, 105, 0.14)' : 'rgba(0, 255, 135, 0.13)');
            glowLeft.addColorStop(1, 'transparent');
            ctx.fillStyle = glowLeft;
            ctx.fillRect(0, 0, W, H);

            const glowRight = ctx.createRadialGradient(W - 220, H - 220, 10, W - 220, H - 220, 580);
            glowRight.addColorStop(0, isLight ? 'rgba(124, 58, 237, 0.12)' : 'rgba(157, 78, 221, 0.14)');
            glowRight.addColorStop(1, 'transparent');
            ctx.fillStyle = glowRight;
            ctx.fillRect(0, 0, W, H);

            // 2. Header bar
            const titleText = getTeamDisplayName(state).toUpperCase();
            ctx.textBaseline = 'top';
            ctx.fillStyle = isLight ? '#059669' : '#00ff87';
            ctx.font = '700 20px Inter, system-ui, sans-serif';
            ctx.fillText('EA SPORTS FC MOBILE  •  PLAYSTYLES SQUAD', 60, 48);

            ctx.fillStyle = isLight ? '#0f172a' : '#f8fafc';
            ctx.font = '700 72px Teko, "Arial Narrow", sans-serif';
            ctx.fillText(titleText, 58, 76, 940);

            // Formation badge on right
            const badgeText = state.formation.toUpperCase();
            ctx.font = '700 38px Teko, "Arial Narrow", sans-serif';
            const badgeW = Math.max(190, ctx.measureText(badgeText).width + 54);
            const badgeX = W - 56 - badgeW;
            const badgeY = 66;
            roundRectPath(ctx, badgeX, badgeY, badgeW, 66, 33);
            ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.1)';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = isLight ? 'rgba(5, 150, 105, 0.45)' : 'rgba(0, 255, 135, 0.5)';
            ctx.stroke();

            ctx.fillStyle = isLight ? '#047857' : '#00ff87';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + 35);
            ctx.textAlign = 'left';

            // 3. Football Pitch
            const pitchX = 56;
            const pitchY = 176;
            const pitchW = W - 112;
            const pitchH = 1506;

            ctx.save();
            roundRectPath(ctx, pitchX, pitchY, pitchW, pitchH, 34);
            ctx.clip();

            const turfGrad = ctx.createLinearGradient(0, pitchY, 0, pitchY + pitchH);
            turfGrad.addColorStop(0, '#0c3b28');
            turfGrad.addColorStop(0.5, '#0f4c32');
            turfGrad.addColorStop(1, '#093020');
            ctx.fillStyle = turfGrad;
            ctx.fillRect(pitchX, pitchY, pitchW, pitchH);

            // Alternating mowed grass stripes
            const stripeCount = 12;
            const stripeH = pitchH / stripeCount;
            for (let i = 0; i < stripeCount; i++) {
                if (i % 2 === 0) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.038)';
                    ctx.fillRect(pitchX, pitchY + i * stripeH, pitchW, stripeH);
                }
            }

            // Stadium floodlight glow
            const pitchGlow = ctx.createRadialGradient(pitchX + pitchW / 2, pitchY + pitchH * 0.46, 80, pitchX + pitchW / 2, pitchY + pitchH * 0.46, pitchW * 0.72);
            pitchGlow.addColorStop(0, 'rgba(0, 255, 135, 0.14)');
            pitchGlow.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
            ctx.fillStyle = pitchGlow;
            ctx.fillRect(pitchX, pitchY, pitchW, pitchH);

            // Vector pitch markings (same proportions as 800x1000 SVG)
            const sx = v => pitchX + (v / 800) * pitchW;
            const sy = v => pitchY + (v / 1000) * pitchH;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
            ctx.lineWidth = 3.5;

            ctx.strokeRect(sx(26), sy(26), sx(774) - sx(26), sy(974) - sy(26));
            // Halfway line
            ctx.beginPath();
            ctx.moveTo(sx(26), sy(500));
            ctx.lineTo(sx(774), sy(500));
            ctx.stroke();
            // Center circle & spot
            const centerR = (92 / 800) * pitchW;
            ctx.beginPath();
            ctx.arc(sx(400), sy(500), centerR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(sx(400), sy(500), 8, 0, Math.PI * 2);
            ctx.fill();
            // Top penalty box & 6-yard box
            ctx.strokeRect(sx(190), sy(26), sx(610) - sx(190), sy(188) - sy(26));
            ctx.strokeRect(sx(302), sy(26), sx(498) - sx(302), sy(84) - sy(26));
            ctx.beginPath();
            ctx.arc(sx(400), sy(134), 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(sx(400), sy(134), centerR * 0.96, 0.22 * Math.PI, 0.78 * Math.PI);
            ctx.stroke();
            // Bottom penalty box & 6-yard box
            ctx.strokeRect(sx(190), sy(812), sx(610) - sx(190), sy(974) - sy(812));
            ctx.strokeRect(sx(302), sy(916), sx(498) - sx(302), sy(974) - sy(916));
            ctx.beginPath();
            ctx.arc(sx(400), sy(866), 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(sx(400), sy(866), centerR * 0.96, 1.22 * Math.PI, 1.78 * Math.PI);
            ctx.stroke();
            // Corner arcs
            const cornerR = 30;
            ctx.beginPath(); ctx.arc(sx(26), sy(26), cornerR, 0, Math.PI / 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(sx(774), sy(26), cornerR, Math.PI / 2, Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.arc(sx(26), sy(974), cornerR, -Math.PI / 2, 0); ctx.stroke();
            ctx.beginPath(); ctx.arc(sx(774), sy(974), cornerR, Math.PI, Math.PI * 1.5); ctx.stroke();
            ctx.restore();

            // Outer pitch glass rim
            roundRectPath(ctx, pitchX, pitchY, pitchW, pitchH, 34);
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.25)';
            ctx.stroke();

            // Preload needed images
            const imageCache = new Map();
            const isFileProto = location.protocol === 'file:';
            const useEmbedded = useEmbeddedFallback || isFileProto;
            const iconDataMap = window.SQUAD_ICON_DATA || {};

            const needed = [];
            state.slots.forEach(items => {
                items.forEach(entry => {
                    const ps = bySlug.get(entry.slug);
                    if (!ps) return;
                    const key = useEmbedded ? ps.imgBase : `${ps.imgBase}_${entry.level}`;
                    if (!imageCache.has(key)) {
                        imageCache.set(key, null);
                        const src = useEmbedded ? iconDataMap[ps.imgBase] : `../assets/${ps.imgBase}_${entry.level}.png`;
                        if (src) {
                            needed.push(loadImage(src).then(img => imageCache.set(key, img)));
                        }
                    }
                });
            });
            await Promise.all(needed);

            // 4. Draw all 11 position nodes
            const formationSlots = FORMATIONS[state.formation];
            const densities = computeRowDensity(formationSlots);
            const roleColors = {
                att: '#00e5ff',
                mid: '#00ff87',
                def: '#f5b82e',
                gk:  '#c084fc'
            };

            formationSlots.forEach((slot, idx) => {
                const items = state.slots[idx] || [];
                const count = items.length;
                const dense = densities[idx] >= 4;
                const ultraDense = densities[idx] >= 5;
                const px = pitchX + pitchW * (slot.x / 100);
                const py = pitchY + pitchH * (slot.y / 100);
                const roleColor = roleColors[getRoleGroup(slot.pos)] || '#00ff87';

                if (count === 0) {
                    // Compact position pill only — zero empty slots
                    const nw = 90;
                    const nh = 48;
                    roundRectPath(ctx, px - nw / 2, py - nh / 2, nw, nh, 16);
                    ctx.fillStyle = 'rgba(8, 17, 26, 0.72)';
                    ctx.fill();
                    ctx.lineWidth = 1.5;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
                    ctx.stroke();

                    ctx.fillStyle = roleColor;
                    ctx.font = '800 22px Inter, system-ui, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(slot.pos, px, py + 1);
                    return;
                }

                // Dynamic card width fitted strictly to count (1, 2, or 3)
                const iconSize = count === 1 ? 66 : (count === 2 ? 58 : (ultraDense ? 46 : (dense ? 50 : 54)));
                const itemSlotW = count === 1 ? 94 : (count === 2 ? 84 : (ultraDense ? 68 : (dense ? 74 : 80)));
                const padX = ultraDense ? 10 : 14;
                const cardW = itemSlotW * count + padX * 2;
                const showNameLabels = state.showNames;
                const cardH = showNameLabels ? (iconSize + 76) : (iconSize + 54);
                const cardX = Math.max(pitchX + 14, Math.min(pitchX + pitchW - 14 - cardW, px - cardW / 2));
                const cardY = py - cardH / 2;

                // Soft shadow
                ctx.save();
                ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
                ctx.shadowBlur = 22;
                ctx.shadowOffsetY = 8;
                roundRectPath(ctx, cardX, cardY, cardW, cardH, 20);
                ctx.fillStyle = 'rgba(7, 18, 28, 0.78)';
                ctx.fill();
                ctx.restore();

                // Glass rim border
                roundRectPath(ctx, cardX, cardY, cardW, cardH, 20);
                ctx.lineWidth = 1.6;
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
                ctx.stroke();

                // Position badge overlapping top edge
                const posW = Math.max(54, slot.pos.length * 14 + 24);
                const posH = 28;
                const posX = cardX + cardW / 2 - posW / 2;
                const posY = cardY - posH / 2;
                roundRectPath(ctx, posX, posY, posW, posH, 14);
                ctx.fillStyle = '#09151e';
                ctx.fill();
                ctx.lineWidth = 1.8;
                ctx.strokeStyle = roleColor;
                ctx.stroke();

                ctx.fillStyle = roleColor;
                ctx.font = '800 15px Inter, system-ui, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(slot.pos, posX + posW / 2, posY + posH / 2 + 1);

                // Draw ONLY chosen PlayStyles centered inside card
                const iconTopY = cardY + 24;
                items.forEach((entry, i) => {
                    const ps = bySlug.get(entry.slug);
                    if (!ps) return;
                    const cx = cardX + padX + itemSlotW * i + itemSlotW / 2;
                    if (useEmbedded) {
                        const glyph = imageCache.get(ps.imgBase);
                        const badge = createMetallicBadgeCanvas(glyph, entry.level, 128);
                        ctx.drawImage(badge, cx - iconSize / 2, iconTopY, iconSize, iconSize);
                    } else {
                        const img = imageCache.get(`${ps.imgBase}_${entry.level}`);
                        if (img) {
                            ctx.drawImage(img, cx - iconSize / 2, iconTopY, iconSize, iconSize);
                        }
                    }

                    if (showNameLabels) {
                        ctx.fillStyle = '#f8fafc';
                        ctx.font = `700 ${ultraDense ? 12 : 13}px Inter, system-ui, sans-serif`;
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'top';
                        ctx.fillText(getShortName(ps.name), cx, iconTopY + iconSize + 7, itemSlotW - 4);
                    }
                });
            });

            // 5. Footer bar
            const footerY = 1742;
            const tierCounts = { S: 0, A: 0, B: 0, C: 0, D: 0 };
            let filled = 0;
            state.slots.forEach(items => {
                if (items.length > 0) filled++;
                items.forEach(entry => {
                    const ps = bySlug.get(entry.slug);
                    if (ps && Object.prototype.hasOwnProperty.call(tierCounts, ps.tier)) {
                        tierCounts[ps.tier]++;
                    }
                });
            });

            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isLight ? '#334155' : '#cbd5e1';
            ctx.font = '700 22px Inter, system-ui, sans-serif';
            const filledLabel = `${filled}/11 POSITIONS`;
            ctx.fillText(filledLabel, 60, footerY);

            let pillCursorX = 278;
            const tierBg = { S: '#18181b', A: '#f59e0b', B: '#64748b', C: '#c2410c', D: '#991b1b' };
            const tierFg = { S: '#ffffff', A: '#0b0f19', B: '#ffffff', C: '#ffffff', D: '#ffffff' };
            ['S', 'A', 'B', 'C', 'D'].forEach(tier => {
                if (tierCounts[tier] === 0) return;
                const txt = `${tier}: ${tierCounts[tier]}`;
                ctx.font = '800 18px Inter, system-ui, sans-serif';
                const pw = ctx.measureText(txt).width + 26;
                roundRectPath(ctx, pillCursorX, footerY - 17, pw, 34, 17);
                ctx.fillStyle = tierBg[tier];
                ctx.fill();
                ctx.fillStyle = tierFg[tier];
                ctx.textAlign = 'center';
                ctx.fillText(txt, pillCursorX + pw / 2, footerY + 1);
                pillCursorX += pw + 12;
            });

            ctx.textAlign = 'right';
            ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
            ctx.font = '600 20px Inter, system-ui, sans-serif';
            ctx.fillText('FC Mobile PlayStyles Guide', W - 60, footerY);

            return canvas;
        }

        function triggerBlobDownload(blob, filename) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
        }

        function triggerDataUrlDownload(dataUrl, filename) {
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
        }

        async function downloadSquadImage() {
            const originalLabel = downloadBtnText.textContent;
            downloadBtn.disabled = true;
            downloadBtnText.textContent = tUi('Exporting...');

            try {
                if (document.fonts && document.fonts.ready) {
                    await document.fonts.ready;
                }
                const slugName = getPlaystyleSlug(getTeamDisplayName(state)) || 'fc-mobile-squad';
                const formSlug = getPlaystyleSlug(state.formation);
                const filename = `${slugName}-${formSlug}.png`;

                let canvas = await buildExportCanvas(false);
                let exported = false;

                try {
                    if (canvas.toBlob) {
                        await new Promise((resolve, reject) => {
                            try {
                                canvas.toBlob(blob => {
                                    if (!blob) reject(new Error('Empty blob'));
                                    else {
                                        triggerBlobDownload(blob, filename);
                                        resolve();
                                    }
                                }, 'image/png');
                            } catch (err) {
                                reject(err);
                            }
                        });
                    } else {
                        triggerDataUrlDownload(canvas.toDataURL('image/png'), filename);
                    }
                    exported = true;
                } catch (taintErr) {
                    // Fallback to embedded icon composite if canvas got tainted.
                    canvas = await buildExportCanvas(true);
                    triggerDataUrlDownload(canvas.toDataURL('image/png'), filename);
                    exported = true;
                }

                if (exported) {
                    downloadBtnText.textContent = tUi('Downloaded!');
                    if (exportStatus) exportStatus.textContent = tUi('Downloaded!');
                    setTimeout(() => {
                        downloadBtnText.textContent = originalLabel;
                        downloadBtn.disabled = false;
                    }, 1800);
                    return;
                }
            } catch (err) {
                console.error('Squad image export failed:', err);
                downloadBtnText.textContent = tUi('Export failed');
                if (exportStatus) exportStatus.textContent = tUi('Export failed');
                setTimeout(() => {
                    downloadBtnText.textContent = originalLabel;
                    downloadBtn.disabled = false;
                }, 2200);
            }
        }

        downloadBtn.addEventListener('click', downloadSquadImage);

        // Initial render
        renderPitch();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSquadBuilder, { once: true });
    } else {
        initSquadBuilder();
    }
})();
