// ============================================================================
// FC Mobile PlayStyles - Interactive Football Pitch Squad Builder
// ============================================================================
(function () {
    'use strict';

    const STORAGE_KEY = 'fcm-squad-builder-v2';
    const LEGACY_STORAGE_KEY = 'fcm-squad-builder-v1';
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

    const FORMATION_INFO = {
        '4-3-3 Attack': 'Attacking • CAM + Wingers',
        '4-3-3 Holding': 'Balanced • CDM Anchor',
        '4-3-3 Flat': 'Control • 3 Central Mids',
        '4-2-4': 'All-Out Attack • 4 Forwards',
        '4-1-2-1-2 Narrow': 'Diamond • Dual Strikers',
        '4-1-2-1-2 Wide': 'Wide Diamond • LM & RM',
        '4-2-3-1 Narrow': 'Playmaker • Triple CAM',
        '4-2-3-1 Wide': 'Balanced • Double Pivot',
        '4-4-2 Flat': 'Classic • Two Banks of Four',
        '3-5-2': 'Midfield Overload • 3 CBs',
        '3-4-3 Diamond': 'High Press • Wingers + Diamond',
        '5-2-2-1': 'Counter • Wing-Backs'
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
        'Power Shot': 'Power',
        'Penalty Expert': 'Penalty',
        'Chip Shot': 'Chip',
        'Dead Ball': 'Dead Ball',
        'Trickster': 'Trickster',
        'Rapid': 'Rapid',
        'Tiki Taka': 'Tiki Taka',
        'Bullet Pass': 'Bullet',
        'Whipped Cross': 'Whipped',
        'Incisive Through Pass': 'Incisive',
        'Driven Lob Through': 'Lob Thru',
        'Anticipate': 'Anticip.',
        'Guardian': 'Guardian',
        'Slide Tackle': 'Slide',
        'Accelerator': 'Accel',
        'Relentless': 'Stamina',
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

    // Priority-mixed levels: 1st = Violet (3), 2nd = Gold (2), 3rd = Silver (1)
    function getRecommendedEntries(pos, byName) {
        const recNames = RECOMMENDED_COMBOS[pos] || [];
        return recNames
            .slice(0, MAX_PER_SLOT)
            .map(name => byName.get(normalizeText(name)))
            .filter(Boolean)
            .map((ps, idx) => ({
                slug: getPlaystyleSlug(ps.name),
                level: idx === 0 ? 3 : (idx === 1 ? 2 : 1)
            }));
    }

    function createRecommendedSlots(formationName, byName) {
        return FORMATIONS[formationName].map(slot => getRecommendedEntries(slot.pos, byName));
    }

    function loadState(bySlug, byName) {
        const fallbackFormation = '4-3-3 Attack';
        const defaults = {
            formation: fallbackFormation,
            teamName: '',
            showNames: true,
            slots: createRecommendedSlots(fallbackFormation, byName)
        };
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY);
            if (!raw) return defaults;
            const parsed = JSON.parse(raw);
            const formation = FORMATIONS[parsed.formation] ? parsed.formation : fallbackFormation;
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
                    const rawLvl = entry && Number(entry.level);
                    const lvl = [1, 2, 3].includes(rawLvl) ? rawLvl : (cleaned.length === 0 ? 3 : (cleaned.length === 1 ? 2 : 1));
                    if (slug && bySlug.has(slug) && !seen.has(slug)) {
                        seen.add(slug);
                        cleaned.push({ slug, level: lvl });
                    }
                }
                return cleaned;
            });
            return { formation, teamName, showNames, slots };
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
        return formationSlots.map(slot =>
            formationSlots.filter(other => Math.abs(slot.y - other.y) <= 13).length
        );
    }

    function renderMiniPitchHtml(slots) {
        const dots = slots.map(s =>
            `<i class="dot-${getRoleGroup(s.pos)}" style="left:${s.x}%;top:${s.y}%;"></i>`
        ).join('');
        return `<span class="formation-mini-pitch" aria-hidden="true">${dots}</span>`;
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

        // Toolbar elements
        const squadNameInput = document.getElementById('squadNameInput');
        const formationDropdown = document.getElementById('formationDropdown');
        const formationTrigger = document.getElementById('formationTrigger');
        const formationTriggerMini = document.getElementById('formationTriggerMini');
        const formationTriggerName = document.getElementById('formationTriggerName');
        const formationTriggerSub = document.getElementById('formationTriggerSub');
        const formationMenu = document.getElementById('formationMenu');

        const autoFillBtn = document.getElementById('autoFillMetaBtn');
        const clearSquadBtn = document.getElementById('clearSquadBtn');
        const toggleNamesBtn = document.getElementById('toggleNamesBtn');
        const downloadBtn = document.getElementById('downloadSquadBtn');
        const downloadBtnText = document.getElementById('downloadBtnText');
        const exportStatus = document.getElementById('exportStatus');

        // Pitch & summary elements
        const pitchEl = document.getElementById('squadPitch');
        const pitchTeamTitle = document.getElementById('pitchTeamTitle');
        const pitchFormationBadge = document.getElementById('pitchFormationBadge');
        const pitchFilledNum = document.getElementById('pitchFilledNum');
        const pitchLevelMix = document.getElementById('pitchLevelMix');

        const summaryPositions = document.getElementById('summaryPositions');
        const summaryTotal = document.getElementById('summaryTotal');
        const summaryLevelPills = document.getElementById('summaryLevelPills');
        const summaryTierPills = document.getElementById('summaryTierPills');

        // Picker elements
        const picker = document.getElementById('squadPicker');
        const pickerTitle = document.getElementById('squadPickerTitle');
        const pickerCount = document.getElementById('squadPickerCount');
        const closePickerBtn = document.getElementById('closeSquadPicker');
        const selectedBar = document.getElementById('squadSelectedBar');
        const pickerUseRecommended = document.getElementById('pickerUseRecommended');
        const pickerClearPos = document.getElementById('pickerClearPos');
        const pickerSearch = document.getElementById('squadStyleSearch');
        const pickerSearchClear = document.getElementById('squadSearchClear');
        const pickerCategoryTabs = document.getElementById('squadCategoryTabs');
        const pickerOptions = document.getElementById('squadPickerOptions');
        const pickerDoneBtn = document.getElementById('squadPickerDone');

        squadNameInput.value = state.teamName;

        function renderFormationControl() {
            const slots = FORMATIONS[state.formation];
            formationTriggerMini.innerHTML = renderMiniPitchHtml(slots);
            formationTriggerName.textContent = state.formation;
            formationTriggerSub.textContent = tUi(FORMATION_INFO[state.formation] || '');

            const optionsHtml = Object.keys(FORMATIONS).map(name => {
                const active = name === state.formation;
                return `<button type="button" class="formation-option${active ? ' is-active' : ''}" role="option" aria-selected="${active}" data-formation="${escapeHtml(name)}">
                    ${renderMiniPitchHtml(FORMATIONS[name])}
                    <span class="formation-option-copy">
                        <strong>${escapeHtml(name)}</strong>
                        <small>${escapeHtml(tUi(FORMATION_INFO[name] || ''))}</small>
                    </span>
                </button>`;
            }).join('');
            formationMenu.innerHTML = `<div class="formation-grid">${optionsHtml}</div>`;
        }

        function setFormationMenuOpen(open) {
            formationMenu.hidden = !open;
            formationTrigger.setAttribute('aria-expanded', String(open));
        }

        function syncToggleNamesButton() {
            pitchEl.classList.toggle('hide-names', !state.showNames);
            toggleNamesBtn.classList.toggle('active', state.showNames);
            toggleNamesBtn.setAttribute('aria-pressed', String(state.showNames));
        }

        function renderSummary() {
            let filledPositions = 0;
            let totalTraits = 0;
            const tierCounts = { S: 0, A: 0, B: 0, C: 0, D: 0 };
            const levelCounts = { 3: 0, 2: 0, 1: 0 };

            state.slots.forEach(items => {
                if (items.length > 0) filledPositions++;
                items.forEach(entry => {
                    const ps = bySlug.get(entry.slug);
                    if (!ps) return;
                    totalTraits++;
                    if (Object.prototype.hasOwnProperty.call(tierCounts, ps.tier)) {
                        tierCounts[ps.tier]++;
                    }
                    if (Object.prototype.hasOwnProperty.call(levelCounts, entry.level)) {
                        levelCounts[entry.level]++;
                    }
                });
            });

            if (pitchFilledNum) pitchFilledNum.textContent = String(filledPositions);
            if (summaryPositions) summaryPositions.textContent = String(filledPositions);
            if (summaryTotal) summaryTotal.textContent = String(totalTraits);

            if (pitchLevelMix) {
                pitchLevelMix.innerHTML = [3, 2, 1]
                    .filter(lvl => levelCounts[lvl] > 0)
                    .map(lvl => `<span class="level-mix-pill mix-${lvl}" title="${escapeHtml(tUi(LEVEL_LABELS[lvl]))}"><i></i>${levelCounts[lvl]}</span>`)
                    .join('');
            }

            if (summaryLevelPills) {
                summaryLevelPills.innerHTML = [3, 2, 1].map(lvl => {
                    const count = levelCounts[lvl];
                    return `<span class="level-mix-pill mix-${lvl}${count === 0 ? ' is-zero' : ''}"><i></i>${escapeHtml(tUi(LEVEL_LABELS[lvl]))} <strong>${count}</strong></span>`;
                }).join('');
            }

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
            renderFormationControl();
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

                // STRICT: 0 -> compact "+" button; 1..3 -> ONLY the chosen PlayStyles (no empty slots)
                const bodyHtml = count === 0
                    ? `<span class="pitch-add-cta" aria-hidden="true">+</span>`
                    : `<span class="pitch-node-styles">${items.map(entry => {
                        const ps = bySlug.get(entry.slug);
                        if (!ps) return '';
                        const src = `../assets/${ps.imgBase}_${entry.level}.png`;
                        return `<span class="pitch-style-chip lvl-${entry.level}">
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
                const lvlName = tUi(LEVEL_LABELS[entry.level] || 'Gold');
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
            const selectedBySlug = new Map(selectedItems.map(e => [e.slug, e.level]));
            const isFull = selectedItems.length >= MAX_PER_SLOT;
            const query = normalizeText(pickerSearch.value);

            pickerSearchClear.classList.toggle('is-visible', Boolean(pickerSearch.value));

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
                const activeLvl = selectedBySlug.get(slug) || 0;
                const isSelected = activeLvl > 0;
                const isRec = recSet.has(normalizeText(ps.name));
                const isLocked = !isSelected && isFull;
                const recBadge = isRec ? `<span class="choice-rec">${escapeHtml(tUi('Best fit'))}</span>` : '';

                const locCat = window.getPlaystyleLocaleCategory ? window.getPlaystyleLocaleCategory(ps.category) : ps.category;
                const levelButtons = [1, 2, 3].map(lvl => {
                    const isActive = activeLvl === lvl;
                    const label = tUi(LEVEL_LABELS[lvl]);
                    return `<button type="button" class="level-pick-btn lvl-${lvl}${isActive ? ' is-active' : ''}" data-style="${slug}" data-level="${lvl}" aria-pressed="${isActive}" ${isLocked ? 'disabled' : ''} title="${escapeHtml(ps.name)} — ${escapeHtml(label)}">
                        <img src="../assets/${ps.imgBase}_${lvl}.png" alt="">
                        <span>${escapeHtml(label)}</span>
                    </button>`;
                }).join('');

                return `<div class="squad-style-row${isSelected ? ' is-selected' : ''}${isLocked ? ' is-locked' : ''}">
                    <div class="squad-row-info">
                        <div class="squad-row-title-line">
                            <strong>${escapeHtml(ps.name)}</strong>
                            ${recBadge}
                            <span class="badge-tier tier-${ps.tier}">${ps.tier}-TIER</span>
                        </div>
                        <div class="squad-row-meta">
                            <span>${escapeHtml(locCat)}</span>
                        </div>
                    </div>
                    <div class="level-pick-group" role="group" aria-label="${escapeHtml(ps.name)} level">
                        ${levelButtons}
                    </div>
                </div>`;
            }).join('');
        }

        function openPicker(slotIndex) {
            setFormationMenuOpen(false);
            editingSlot = slotIndex;
            const slotDef = FORMATIONS[state.formation][slotIndex];
            pickerTitle.textContent = `${slotDef.pos} — ${tUi(getRoleLabel(slotDef.pos))}`;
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

        // Formation custom dropdown events
        formationTrigger.addEventListener('click', () => {
            const isOpen = formationTrigger.getAttribute('aria-expanded') === 'true';
            setFormationMenuOpen(!isOpen);
        });

        formationMenu.addEventListener('click', event => {
            const opt = event.target.closest('.formation-option[data-formation]');
            if (!opt) return;
            switchFormation(opt.dataset.formation);
            setFormationMenuOpen(false);
            formationTrigger.focus();
        });

        document.addEventListener('click', event => {
            if (!formationMenu.hidden && !formationDropdown.contains(event.target)) {
                setFormationMenuOpen(false);
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !formationMenu.hidden) {
                setFormationMenuOpen(false);
                formationTrigger.focus();
            }
        });

        // Pitch & toolbar events
        pitchNodesEl.addEventListener('click', event => {
            const node = event.target.closest('.pitch-node[data-slot-index]');
            if (!node) return;
            openPicker(Number(node.dataset.slotIndex));
        });

        squadNameInput.addEventListener('input', event => {
            state.teamName = event.target.value.slice(0, 36);
            pitchTeamTitle.textContent = getTeamDisplayName(state);
            saveState(state);
        });

        autoFillBtn.addEventListener('click', () => {
            state.slots = createRecommendedSlots(state.formation, byName);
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

        // Picker dialog events
        closePickerBtn.addEventListener('click', () => picker.close());
        pickerDoneBtn.addEventListener('click', () => picker.close());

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

        pickerSearchClear.addEventListener('click', () => {
            pickerSearch.value = '';
            renderPickerOptions();
            pickerSearch.focus();
        });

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

        // Direct multi-level selection: click Silver/Gold/Violet to add, switch level, or toggle off
        pickerOptions.addEventListener('click', event => {
            const btn = event.target.closest('button.level-pick-btn[data-style][data-level]');
            if (!btn || btn.disabled || editingSlot < 0) return;
            const slug = btn.dataset.style;
            const lvl = Number(btn.dataset.level);
            const items = state.slots[editingSlot];
            const existingIdx = items.findIndex(e => e.slug === slug);

            if (existingIdx >= 0) {
                if (items[existingIdx].level === lvl) {
                    items.splice(existingIdx, 1);
                } else {
                    items[existingIdx].level = lvl;
                }
            } else if (items.length < MAX_PER_SLOT) {
                items.push({ slug, level: lvl });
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
            state.slots[editingSlot] = getRecommendedEntries(slotDef.pos, byName);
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

            pentagonPath(g, cx, cy, size * 0.82);
            g.lineWidth = Math.max(1.5, size * 0.018);
            g.strokeStyle = pal.stroke;
            g.stroke();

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
            const H = 1860;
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
            const pitchH = 1520;

            ctx.save();
            roundRectPath(ctx, pitchX, pitchY, pitchW, pitchH, 34);
            ctx.clip();

            const turfGrad = ctx.createLinearGradient(0, pitchY, 0, pitchY + pitchH);
            turfGrad.addColorStop(0, '#0a3c27');
            turfGrad.addColorStop(0.5, '#0f5235');
            turfGrad.addColorStop(1, '#08301f');
            ctx.fillStyle = turfGrad;
            ctx.fillRect(pitchX, pitchY, pitchW, pitchH);

            const stripeCount = 12;
            const stripeH = pitchH / stripeCount;
            for (let i = 0; i < stripeCount; i++) {
                if (i % 2 === 0) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.042)';
                    ctx.fillRect(pitchX, pitchY + i * stripeH, pitchW, stripeH);
                }
            }

            const pitchGlow = ctx.createRadialGradient(pitchX + pitchW / 2, pitchY + pitchH * 0.45, 80, pitchX + pitchW / 2, pitchY + pitchH * 0.45, pitchW * 0.72);
            pitchGlow.addColorStop(0, 'rgba(0, 255, 135, 0.16)');
            pitchGlow.addColorStop(1, 'rgba(0, 0, 0, 0.28)');
            ctx.fillStyle = pitchGlow;
            ctx.fillRect(pitchX, pitchY, pitchW, pitchH);

            // Vector pitch markings + goal nets
            const sx = v => pitchX + (v / 800) * pitchW;
            const sy = v => pitchY + (v / 1000) * pitchH;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
            ctx.lineWidth = 3.5;

            ctx.strokeRect(sx(26), sy(26), sx(774) - sx(26), sy(974) - sy(26));
            // Top & bottom goal nets
            ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
            ctx.fillRect(sx(348), sy(8), sx(452) - sx(348), sy(26) - sy(8));
            ctx.strokeRect(sx(348), sy(8), sx(452) - sx(348), sy(26) - sy(8));
            ctx.fillRect(sx(348), sy(974), sx(452) - sx(348), sy(992) - sy(974));
            ctx.strokeRect(sx(348), sy(974), sx(452) - sx(348), sy(992) - sy(974));
            ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';

            // Halfway line & center circle
            ctx.beginPath();
            ctx.moveTo(sx(26), sy(500));
            ctx.lineTo(sx(774), sy(500));
            ctx.stroke();
            const centerR = (92 / 800) * pitchW;
            ctx.beginPath();
            ctx.arc(sx(400), sy(500), centerR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(sx(400), sy(500), 8, 0, Math.PI * 2);
            ctx.fill();
            // Penalty boxes
            ctx.strokeRect(sx(190), sy(26), sx(610) - sx(190), sy(188) - sy(26));
            ctx.strokeRect(sx(302), sy(26), sx(498) - sx(302), sy(84) - sy(26));
            ctx.beginPath(); ctx.arc(sx(400), sy(134), 6, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx(400), sy(134), centerR * 0.96, 0.22 * Math.PI, 0.78 * Math.PI); ctx.stroke();

            ctx.strokeRect(sx(190), sy(812), sx(610) - sx(190), sy(974) - sy(812));
            ctx.strokeRect(sx(302), sy(916), sx(498) - sx(302), sy(974) - sy(916));
            ctx.beginPath(); ctx.arc(sx(400), sy(866), 6, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(sx(400), sy(866), centerR * 0.96, 1.22 * Math.PI, 1.78 * Math.PI); ctx.stroke();
            // Corner arcs
            const cornerR = 30;
            ctx.beginPath(); ctx.arc(sx(26), sy(26), cornerR, 0, Math.PI / 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(sx(774), sy(26), cornerR, Math.PI / 2, Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.arc(sx(26), sy(974), cornerR, -Math.PI / 2, 0); ctx.stroke();
            ctx.beginPath(); ctx.arc(sx(774), sy(974), cornerR, Math.PI, Math.PI * 1.5); ctx.stroke();
            ctx.restore();

            roundRectPath(ctx, pitchX, pitchY, pitchW, pitchH, 34);
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.26)';
            ctx.stroke();

            // Preload icons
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
                att: '#38e8ff',
                mid: '#00ff87',
                def: '#fbbf24',
                gk:  '#c084fc'
            };
            const lvlTints = {
                1: { bg: 'rgba(226, 232, 240, 0.16)', border: 'rgba(203, 213, 225, 0.45)' },
                2: { bg: 'rgba(251, 191, 36, 0.18)', border: 'rgba(251, 191, 36, 0.5)' },
                3: { bg: 'rgba(192, 132, 252, 0.2)', border: 'rgba(192, 132, 252, 0.52)' }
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
                    const nw = 90;
                    const nh = 48;
                    roundRectPath(ctx, px - nw / 2, py - nh / 2, nw, nh, 16);
                    ctx.fillStyle = 'rgba(8, 17, 26, 0.72)';
                    ctx.fill();
                    ctx.lineWidth = 1.5;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
                    ctx.stroke();

                    ctx.fillStyle = roleColor;
                    ctx.font = '800 22px Inter, system-ui, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(slot.pos, px, py + 1);
                    return;
                }

                const iconSize = count === 1 ? 66 : (count === 2 ? 58 : (ultraDense ? 44 : (dense ? 48 : 54)));
                const medW = count === 1 ? 94 : (count === 2 ? 84 : (ultraDense ? 64 : (dense ? 70 : 78)));
                const gap = ultraDense ? 6 : 8;
                const padX = ultraDense ? 10 : 14;
                const cardW = medW * count + gap * (count - 1) + padX * 2;
                const showNameLabels = state.showNames;
                const medH = showNameLabels ? (iconSize + 36) : (iconSize + 16);
                const cardH = medH + 40;
                const cardX = Math.max(pitchX + 14, Math.min(pitchX + pitchW - 14 - cardW, px - cardW / 2));
                const cardY = py - cardH / 2;

                ctx.save();
                ctx.shadowColor = 'rgba(0, 0, 0, 0.48)';
                ctx.shadowBlur = 24;
                ctx.shadowOffsetY = 9;
                roundRectPath(ctx, cardX, cardY, cardW, cardH, 22);
                ctx.fillStyle = 'rgba(7, 18, 28, 0.84)';
                ctx.fill();
                ctx.restore();

                roundRectPath(ctx, cardX, cardY, cardW, cardH, 22);
                ctx.lineWidth = 1.6;
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
                ctx.stroke();

                // Position badge
                const posW = Math.max(54, slot.pos.length * 14 + 24);
                const posH = 28;
                const posX = cardX + cardW / 2 - posW / 2;
                const posY = cardY - posH / 2;
                roundRectPath(ctx, posX, posY, posW, posH, 14);
                ctx.fillStyle = '#07131d';
                ctx.fill();
                ctx.lineWidth = 1.8;
                ctx.strokeStyle = roleColor;
                ctx.stroke();

                ctx.fillStyle = roleColor;
                ctx.font = '800 15px Inter, system-ui, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(slot.pos, posX + posW / 2, posY + posH / 2 + 1);

                // Level-tinted medallions containing ONLY chosen PlayStyles
                const medY = cardY + 24;
                items.forEach((entry, i) => {
                    const ps = bySlug.get(entry.slug);
                    if (!ps) return;
                    const mx = cardX + padX + i * (medW + gap);
                    const cx = mx + medW / 2;
                    const tint = lvlTints[entry.level] || lvlTints[2];

                    roundRectPath(ctx, mx, medY, medW, medH, 14);
                    ctx.fillStyle = tint.bg;
                    ctx.fill();
                    ctx.lineWidth = 1.3;
                    ctx.strokeStyle = tint.border;
                    ctx.stroke();

                    const iconTopY = medY + 8;
                    if (useEmbedded) {
                        const glyph = imageCache.get(ps.imgBase);
                        const badge = createMetallicBadgeCanvas(glyph, entry.level, 128);
                        ctx.drawImage(badge, cx - iconSize / 2, iconTopY, iconSize, iconSize);
                    } else {
                        const img = imageCache.get(`${ps.imgBase}_${entry.level}`);
                        if (img) ctx.drawImage(img, cx - iconSize / 2, iconTopY, iconSize, iconSize);
                    }

                    if (showNameLabels) {
                        ctx.fillStyle = '#f8fafc';
                        ctx.font = `700 ${ultraDense ? 11 : 12}px Inter, system-ui, sans-serif`;
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'top';
                        ctx.fillText(getShortName(ps.name), cx, iconTopY + iconSize + 6, medW - 6);
                    }
                });
            });

            // 5. Footer bar: Filled + Level Mix + Tier Breakdown
            const footerY = 1768;
            const tierCounts = { S: 0, A: 0, B: 0, C: 0, D: 0 };
            const levelCounts = { 3: 0, 2: 0, 1: 0 };
            let filled = 0;
            state.slots.forEach(items => {
                if (items.length > 0) filled++;
                items.forEach(entry => {
                    const ps = bySlug.get(entry.slug);
                    if (ps && Object.prototype.hasOwnProperty.call(tierCounts, ps.tier)) tierCounts[ps.tier]++;
                    if (Object.prototype.hasOwnProperty.call(levelCounts, entry.level)) levelCounts[entry.level]++;
                });
            });

            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = isLight ? '#334155' : '#cbd5e1';
            ctx.font = '800 22px Inter, system-ui, sans-serif';
            ctx.fillText(`${filled}/11 XI`, 60, footerY);

            let cursorX = 180;
            const lvlDotColors = { 3: '#c084fc', 2: '#fbbf24', 1: '#cbd5e1' };
            [3, 2, 1].forEach(lvl => {
                if (levelCounts[lvl] === 0) return;
                const txt = `${LEVEL_LABELS[lvl]} ${levelCounts[lvl]}`;
                ctx.font = '700 17px Inter, system-ui, sans-serif';
                const pw = ctx.measureText(txt).width + 44;
                roundRectPath(ctx, cursorX, footerY - 17, pw, 34, 17);
                ctx.fillStyle = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.08)';
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = lvlDotColors[lvl];
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(cursorX + 18, footerY, 6, 0, Math.PI * 2);
                ctx.fillStyle = lvlDotColors[lvl];
                ctx.fill();

                ctx.fillStyle = isLight ? '#0f172a' : '#f8fafc';
                ctx.textAlign = 'left';
                ctx.fillText(txt, cursorX + 31, footerY + 1);
                cursorX += pw + 10;
            });

            cursorX += 14;
            const tierBg = { S: '#18181b', A: '#f59e0b', B: '#64748b', C: '#c2410c', D: '#991b1b' };
            const tierFg = { S: '#ffffff', A: '#0b0f19', B: '#ffffff', C: '#ffffff', D: '#ffffff' };
            ['S', 'A', 'B', 'C', 'D'].forEach(tier => {
                if (tierCounts[tier] === 0) return;
                const txt = `${tier}: ${tierCounts[tier]}`;
                ctx.font = '800 17px Inter, system-ui, sans-serif';
                const pw = ctx.measureText(txt).width + 26;
                roundRectPath(ctx, cursorX, footerY - 17, pw, 34, 17);
                ctx.fillStyle = tierBg[tier];
                ctx.fill();
                ctx.fillStyle = tierFg[tier];
                ctx.textAlign = 'center';
                ctx.fillText(txt, cursorX + pw / 2, footerY + 1);
                cursorX += pw + 10;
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
                } catch (taintErr) {
                    canvas = await buildExportCanvas(true);
                    triggerDataUrlDownload(canvas.toDataURL('image/png'), filename);
                }

                downloadBtnText.textContent = tUi('Downloaded!');
                if (exportStatus) exportStatus.textContent = tUi('Downloaded!');
                setTimeout(() => {
                    downloadBtnText.textContent = originalLabel;
                    downloadBtn.disabled = false;
                }, 1800);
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

        renderPitch();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSquadBuilder, { once: true });
    } else {
        initSquadBuilder();
    }
})();
