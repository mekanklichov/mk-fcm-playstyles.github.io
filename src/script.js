const playstylesData = [
    {
        "name": "Finesse Expert",
        "imgBase": "playstyle_256_PLAYSTYLE_POWER_FINESSE",
        "category": "FINISHING",
        "tier": "S",
        "desc": "Player can curl finesse shots past the keeper with great accuracy.",
        "lvl1": "Performs finesse shots with slight faster ball speed, additional curve and improved accuracy.",
        "lvl2": "Performs finesse shots with greater ball speed, additional curve and improved accuracy.",
        "lvl3": "Performs finesse shots much with even greater ball speed, additional curve and improved accuracy.",
        "positions": [
            "ST",
            "LW",
            "RW",
            "CAM"
        ],
        "activation": "Performs a curved shot aiming for the far corner.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_FINESSE_SHOT.png"
    },
    {
        "name": "Clinical Finisher",
        "imgBase": "playstyle_256_PLAYSTYLE_CLINICAL_FINISHER",
        "category": "FINISHING",
        "tier": "B",
        "desc": "Player can accurately place the ball in the net from close to mid-range shooting distance.",
        "lvl1": "Increases accuracy and shot speed for regular shots from mid-to close range.",
        "lvl2": "Further increases accuracy and shot speed for regular shots from mid-to close range.",
        "lvl3": "Exceptionally increases accuracy and shot speed for regular shots from mid-to close range.",
        "positions": [
            "ST"
        ],
        "activation": "Fires a quick, accurate ground shot inside the box.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_CLINICAL_FINISHER.png"
    },
    {
        "name": "Power Shot",
        "imgBase": "playstyle_256_PLAYSTYLE_POWER_SHOT",
        "category": "FINISHING",
        "tier": "B",
        "desc": "Player can take powerful shots with high precision",
        "lvl1": "Increases accuracy and shot speed for power shots.",
        "lvl2": "Further increases accuracy and shot speed for power shots, while also providing faster kick animation and lower elevation to keep shot on target.",
        "lvl3": "Greatly increases accuracy and shot speed for power shots, while also providing even faster kick animation and lower elevation to keep shot on target.",
        "positions": [
            "ST",
            "CAM"
        ],
        "activation": "Performing a heavy-velocity power shot on target.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_POWER_SHOT.png"
    },
    {
        "name": "Penalty Expert",
        "imgBase": "playstyle_256_PLAYSTYLE_PENALTY_EXPERT",
        "category": "FINISHING",
        "tier": "D",
        "desc": "Player has exceptional accuracy at penalty kicks.",
        "lvl1": "Increases accuracy and shot speed for penalty kicks.",
        "lvl2": "Further increases accuracy and shot speed for penalty kicks, while also showing a red dot of the kick target after your swipe.",
        "lvl3": "Greatly increases accuracy and shot speed for penalty kicks, while also showing a red dot of the kick target after your swipe.",
        "positions": [
            "Penalty Taker"
        ],
        "activation": "Performing a penalty kick.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_PENALTY_EXPERT.png"
    },
    {
        "name": "Chip Shot",
        "imgBase": "playstyle_256_PLAYSTYLE_CHIP_MASTER",
        "category": "FINISHING",
        "tier": "D",
        "desc": "Player has exceptional skill at chipping the goalkeeper.",
        "lvl1": "Chip shots have an unique dipping trajectory with increased accuracy and shot speed.",
        "lvl2": "Chip shots have an unique dipping trajectory with further increased accuracy and shot speed.",
        "lvl3": "Chip shots have an unique dipping trajectory with greatly increased accuracy and shot speed.",
        "positions": [
            "ST",
            "LW",
            "RW"
        ],
        "activation": "Lobs the ball high over the goalkeeper.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_CHIP_MASTER.png"
    },
    {
        "name": "Dead Ball",
        "imgBase": "playstyle_256_PLAYSTYLE_DEAD_BALL",
        "category": "FINISHING",
        "tier": "D",
        "desc": "Player who is known for performing direct free kick shooting with great accuracy.",
        "lvl1": "Increases accuracy and shot speed for free kick shots.",
        "lvl2": "Further increases accuracy and shot speed, plus enhanced trajectory curvature for free kick shots at long range, while also showing a red dot of the kick target after your swipe.",
        "lvl3": "Also applies a new shot type that allows the ball to travel at high speed with sudden dips and unpredictable movement.",
        "positions": [
            "Free Kick Taker"
        ],
        "activation": "Performing a free kick.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_DEAD_BALL.png"
    },
    {
        "name": "Trickster",
        "imgBase": "playstyle_256_PLAYSTYLE_TRICKSTER",
        "category": "BALL CONTROL",
        "tier": "S",
        "desc": "Player can more effectively perform skill moves and beat defenders in 1v1 situations.",
        "lvl1": "Performs skill moves with increased speed while keeping the ball close.",
        "lvl2": "Performs skill moves with even more speed while keeping the ball close.",
        "lvl3": "Performs skill moves with much more speed while staying tight on the ball.",
        "positions": [
            "ST",
            "LW",
            "RW"
        ],
        "activation": "Performing skill moves to beat defenders.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_TRICKSTER.png"
    },
    {
        "name": "Rapid",
        "imgBase": "playstyle_256_PLAYSTYLE_SPEED_DRIBBLER",
        "category": "BALL CONTROL",
        "tier": "S",
        "desc": "Player has a more explosive acceleration for sprint dribble and knock-ons.",
        "lvl1": "Faster acceleration when sprint dribbling.",
        "lvl2": "Even faster acceleration when sprint dribbling and knock-ons, with better ball control ability.",
        "lvl3": "Super faster acceleration when sprint dribbling and knock-ons, with even better ball control ability.",
        "positions": [
            "LW",
            "RW",
            "ST",
            "LM",
            "RM"
        ],
        "activation": "Performing a rapid burst of speed while pushing the ball ahead.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_SPEED_DRIBBLER.png"
    },
    {
        "name": "Tiki Taka",
        "imgBase": "playstyle_256_PLAYSTYLE_TIKI_TAKA",
        "category": "PASSING",
        "tier": "A",
        "desc": "Player is able to perform more accurate and faster ground passes.",
        "lvl1": "Ground passes are faster and highly accurate.",
        "lvl2": "Ground passes & dinked passes are even faster and more accurate.",
        "lvl3": "Ground passes & dinked passes are significantly faster and accurate, with reduced trap error of the receiver.",
        "positions": [
            "CM",
            "CAM"
        ],
        "activation": "Performing ground passes between teammates.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_TIKI_TAKA.png"
    },
    {
        "name": "Bullet Pass",
        "imgBase": "playstyle_256_PLAYSTYLE_BULLET_PASS",
        "category": "PASSING",
        "tier": "B",
        "desc": "Player is able to perform more accurate and faster driven ground passes.",
        "lvl1": "Increases accuracy and pass speed, without impacting the trapping difficulty of the receiver.",
        "lvl2": "Greatly increases accuracy and pass speed, without impacting the trapping difficulty of the receiver.",
        "lvl3": "Significantly increases accuracy and pass speed, without impacting the trapping difficulty of the receiver.",
        "positions": [
            "CM",
            "CDM"
        ],
        "activation": "Perform driven ground passes.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_BULLET_PASS.png"
    },
    {
        "name": "Whipped Cross",
        "imgBase": "playstyle_256_PLAYSTYLE_WHIPPED_CROSSER",
        "category": "PASSING",
        "tier": "C",
        "desc": "Player can perform high-speed whipped crosses into the box.",
        "lvl1": "Lob crosses will have increased accuracy and curve. Plus reduced error when taking corner kicks.",
        "lvl2": "Lob and ground crosses are faster, with further increased accuracy and curve. Plus reduced error when taking corner kicks.",
        "lvl3": "All crosses are significanlty faster, with greatly increased accuracy and curve. Also increases corner kick accuracy. Plus reduced error when taking corner kicks.",
        "positions": [
            "LM",
            "RM",
            "LB",
            "RB",
            "Corner Taker"
        ],
        "activation": "Delivers a curving, whipped cross into the penalty box.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_WHIPPED_CROSSER.png"
    },
    {
        "name": "Incisive Through Pass",
        "imgBase": "playstyle_256_PLAYSTYLE_INCISIVE_THROUGH",
        "category": "PASSING",
        "tier": "B",
        "desc": "Player who is known for making defense-splitting through passes for a teammate to run onto.",
        "lvl1": "Ground Through Passes are more accurate, and travel at a higher speed.",
        "lvl2": "Ground Through Passes and Dinked Ground Through Passes are even more accurate, and travel at a higher speed. Plus reduced trap error of the receiver.",
        "lvl3": "Ground Through Passes and Dinked Ground Through Passes are significantly more accurate, with more impact on user control, and travel at a higher speed. Plus reduced trap error of the receiver.",
        "positions": [
            "CAM"
        ],
        "activation": "Performing through ball into defensive gaps.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_INCISIVE_THROUGH.png"
    },
    {
        "name": "Driven Lob Through",
        "imgBase": "playstyle_256_PLAYSTYLE_DRIVEN_LOB_THROUGH",
        "category": "PASSING",
        "tier": "B",
        "desc": "Player who is known for performing accurate lobbed through passes to teammates.",
        "lvl1": "Lob through passes are more accurate, also travel at a slightly higher speed.",
        "lvl2": "Lob through passes are even more accurate, also travel at a higher speed. Plus reduced trap error of the receiver.",
        "lvl3": "Lob through passes are much more accurate, also travel at an even higher speed. Plus reduced trap error of the receiver.",
        "positions": [
            "CAM",
            "CM"
        ],
        "activation": "Lofts a ball over defensive lines into space.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_DRIVEN_LOB_THROUGH.png"
    },
    {
        "name": "Anticipate",
        "imgBase": "playstyle_256_PLAYSTYLE_STAND_TACKLE_MASTER",
        "category": "DEFENDING",
        "tier": "S",
        "desc": "Player has a higher stand tackle proficiency and success rate.",
        "lvl1": "Improved standing tackle range, speed and the ability to stop the ball directly at their feet.",
        "lvl2": "Much improved standing tackle range, speed and the ability to stop the ball directly at their feet.",
        "lvl3": "Also increases chance of triggering opponent stumble or fall.",
        "positions": [
            "CB",
            "CDM",
            "LB",
            "RB"
        ],
        "activation": "Performing a standing tackle against opponent.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_STAND_TACKLE_MASTER.png"
    },
    {
        "name": "Guardian",
        "imgBase": "playstyle_256_PLAYSTYLE_HARD_TACKLE_MASTER",
        "category": "DEFENDING",
        "tier": "D",
        "desc": "Player has a higher hard tackle proficiency and success rate.",
        "lvl1": "Improved hard tackle range, speed and the ability to stop the ball directly at their feet.",
        "lvl2": "Much improved hard tackle range, speed and the ability to stop the ball directly at their feet.",
        "lvl3": "Also increases the chance of triggering opponent stumble or fall.",
        "positions": [
            "CB",
            "CDM"
        ],
        "activation": "Performing a hard tackle against opponent.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_HARD_TACKLE_MASTER.png"
    },
    {
        "name": "Slide Tackle",
        "imgBase": "playstyle_256_PLAYSTYLE_SLIDE_TACKLE",
        "category": "DEFENDING",
        "tier": "C",
        "desc": "Player who is known for often performing slide tackles.",
        "lvl1": "Improved slide tackle coverage, plus quicker execution and faster recovery.",
        "lvl2": "Greatly improved slide tackle coverage, plus even quicker execution and faster recovery. Also grants better ball control when performing a slide tackle.",
        "lvl3": "Significantly improved slide tackle coverage, plus much quicker execution and faster recovery. Also grants better ball control when performing a slide tackle.",
        "positions": [
            "CB",
            "LB",
            "RB"
        ],
        "activation": "Performing a sliding tackle to intercept passes or tackle opponents.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_SLIDE_TACKLE.png"
    },
    {
        "name": "Accelerator",
        "imgBase": "playstyle_256_PLAYSTYLE_ACCELERATOR",
        "category": "PHYSICAL",
        "tier": "A",
        "desc": "Player is able to have a quick burst of speed when accelerating without the ball .",
        "lvl1": "Accelerates faster without the ball.",
        "lvl2": "Accelerates even faster without the ball.",
        "lvl3": "Accelerates exceptionally fast without the ball.",
        "positions": [
            "LM",
            "RM",
            "LB",
            "RB"
        ],
        "activation": "Performing a sprint during off-ball runs.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_ACCELERATOR.png"
    },
    {
        "name": "Relentless",
        "imgBase": "playstyle_256_PLAYSTYLE_RELENTLESS_STAMINA",
        "category": "PHYSICAL",
        "tier": "B",
        "desc": "Player has great stamina and is able to make many runs without getting tired easily.",
        "lvl1": "Reduces fatigue loss during play.",
        "lvl2": "Reduces fatigue loss during play and increases stamina recovery during halftime.",
        "lvl3": "Greatly reduces fatigue loss during play and greatly increases stamina recovery during halftime.",
        "positions": [
            "CM",
            "CDM",
            "LB",
            "RB"
        ],
        "activation": "Before kick off of 2nd half / extra times.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_RELENTLESS_STAMINA.png"
    },
    {
        "name": "Bruiser",
        "imgBase": "playstyle_256_PLAYSTYLE_INTIMIDATOR",
        "category": "PHYSICAL",
        "tier": "A",
        "desc": "Player has greater strength during physical battles, both at protecting the ball while dribbling or contesting the opponent during a jostle.",
        "lvl1": "Increases strength during physical battles.",
        "lvl2": "Greatly increases strength during physical battles.",
        "lvl3": "Significantly increases strength during physical battles.",
        "positions": [
            "CB",
            "CDM",
            "ST"
        ],
        "activation": "During side-by-side physical battles.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_INTIMIDATOR.png"
    },
    {
        "name": "Precision Header",
        "imgBase": "playstyle_256_PLAYSTYLE_AERIAL_MASTER",
        "category": "PHYSICAL",
        "tier": "C",
        "desc": "Player has exceptional performance when heading the ball.",
        "lvl1": "Header shot, passes and clearances are slightly faster and more accurate.",
        "lvl2": "Header shots, passes and clearances are faster and even more accurate.",
        "lvl3": "Header shots, passes and clearances are exceptionally fast and very accurate.",
        "positions": [
            "CB",
            "ST"
        ],
        "activation": "Performing a header toward goal or during clearance.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_AERIAL_DEFENSE.png"
    },
    {
        "name": "Deflector",
        "imgBase": "playstyle_256_PLAYSTYLE_DEFLECTOR",
        "category": "GOALKEEPER",
        "tier": "A",
        "desc": "Goalkeeper has the ability to deflect the ball far, wide and into safer areas.",
        "lvl1": "Performs deflection saves into safer areas with increased ball speed.",
        "lvl2": "Performs deflection saves into safer areas with even faster ball speed.",
        "lvl3": "Performs deflection saves into safer areas or towards free teammates with even greater ball speed.",
        "positions": [
            "GK"
        ],
        "activation": "During GK saves.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_DEFLECTOR.png"
    },
    {
        "name": "Rush Out",
        "imgBase": "playstyle_256_PLAYSTYLE_SUPER_RUSH",
        "category": "GOALKEEPER",
        "tier": "B",
        "desc": "Goalkeeper has the ability to quickly rush out of goal to pressure the opponent.",
        "lvl1": "GKs will have increased speed during rush.",
        "lvl2": "GKs will have more increased speed and better auto tackle ability during rush.",
        "lvl3": "GKs will have greatly increased speed and better auto tackle ability during rush.",
        "positions": [
            "GK"
        ],
        "activation": "Charge GK out aggressively toward the ball.",
        "preview": "playstyle_video_preiview_PREVIEW_PLAYSTYLE_SUPER_RUSH.png"
    }
];

        var activeCategory = 'ALL';
        var activeTier = 'ALL';
        var searchQuery = '';
        let activePosition = 'ALL';

        function initializeBrowse(render) {
            const group = document.getElementById('positionFilter');
            const positions = [...new Set(playstylesData.flatMap(ps => ps.positions))].sort();
            for (const position of ['ALL', ...positions]) {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'btn-filter';
                button.dataset.position = position;
                button.textContent = position === 'ALL' ? 'All positions' : position;
                group.append(button);
            }

            function restore() {
                const params = location.hash.startsWith('#filters?')
                    ? new URLSearchParams(location.hash.slice(9))
                    : new URLSearchParams(location.search);
                const category = params.get('category');
                const tier = params.get('tier');
                activePosition = positions.includes(params.get('position')) ? params.get('position') : 'ALL';
                activeCategory = playstylesData.some(ps => ps.category === category) ? category : 'ALL';
                activeTier = playstylesData.some(ps => ps.tier === tier) ? tier : 'ALL';
                searchQuery = params.get('q') || '';
                document.getElementById('searchInput').value = searchQuery;
                syncMainFilterButtons('#categoryFilters .btn-filter', btn => btn.dataset.cat === activeCategory);
                syncMainFilterButtons('#tierFilters .btn-filter', btn => btn.dataset.tier === activeTier);
            }
            restore();
            window.addEventListener('popstate', () => {
                restore();
                render();
            });
            group.addEventListener('click', event => {
                const button = event.target.closest('[data-position]');
                if (!button) return;
                activePosition = button.dataset.position;
                render();
            });
        }

        function syncBrowseUrl() {
            syncMainFilterButtons('#positionFilter button', button => button.dataset.position === activePosition);
            const url = new URL(location.href);
            const fields = { category: activeCategory, tier: activeTier, position: activePosition };
            for (const [key, value] of Object.entries(fields)) {
                if (value === 'ALL') url.searchParams.delete(key);
                else url.searchParams.set(key, value);
            }
            if (searchQuery) url.searchParams.set('q', searchQuery);
            else url.searchParams.delete('q');
            // Local files permit same-document fragment updates only.
            if (location.protocol === 'file:' && (url.search !== location.search || url.hash.startsWith('#filters?'))) {
                const params = url.searchParams.toString();
                url.search = location.search;
                url.hash = '#filters?' + params;
            }
            if (url.href !== location.href) {
                history.replaceState(history.state, '', url);
            }
        }

        // Helper to normalize strings for robust accent-insensitive and case-insensitive matching
        function normalizeText(str) {
            if (!str) return '';
            return str
                .toString()
                .toLowerCase()
                .replace(/ş/g, 'sh')
                .replace(/ç/g, 'ch')
                .replace(/ğ/g, 'g')
                .replace(/ö/g, 'o')
                .replace(/([og])['’‘ʻʼ]/g, '$1')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .trim();
        }

        function getPlaystyleSlug(name) {
            if (!name) return '';
            return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }

        const isInsideSrc = typeof window !== 'undefined' && window.location.pathname.replace(/\\/g, '/').includes('/src/');
        const assetPrefix = isInsideSrc ? '../assets/' : 'assets/';
        const playstylesPrefix = isInsideSrc ? 'playstyles/' : 'src/playstyles/';

        // Lookup tier for a playstyle name (case-insensitive)
        function getTierForPlaystyle(name) {
            const target = normalizeText(name);
            const ps = playstylesData.find(p => normalizeText(p.name) === target);
            return ps ? ps.tier : null;
        }

        // Update the result count display
        function updateResultCount(count) {
            const el = document.getElementById('resultCount');
            if (!el) return;
            if (count === playstylesData.length) {
                el.textContent = `Showing all ${count} playstyles`;
            } else {
                el.textContent = `Showing ${count} of ${playstylesData.length} playstyles`;
            }
        }

        function syncMainFilterButtons(selector, isSelected) {
            document.querySelectorAll(selector).forEach(button => {
                const selected = isSelected(button);
                button.classList.toggle('active', selected);
                button.setAttribute('aria-pressed', String(selected));
            });
        }

        // Show/hide the "Clear All Filters" button
        function updateClearAllVisibility() {
            const btn = document.getElementById('clearAllFilters');
            const isFiltered = activePosition !== 'ALL' || activeCategory !== 'ALL' || activeTier !== 'ALL' || searchQuery !== '';
            if (btn) {
                btn.classList.toggle('visible', isFiltered);
            }
            updateActiveFilters();
        }

        function updateActiveFilters() {
            const container = document.getElementById('activeFilters');
            if (!container) return;
            container.replaceChildren();

            const active = [];
            if (activePosition !== 'ALL') active.push({ key: 'position', value: activePosition });
            if (activeCategory !== 'ALL') {
                const button = Array.from(document.querySelectorAll('#categoryFilters [data-cat]')).find(item => item.dataset.cat === activeCategory);
                active.push({ key: 'category', value: button ? button.textContent.trim() : activeCategory });
            }
            if (activeTier !== 'ALL') active.push({ key: 'tier', value: `${activeTier}-Tier` });
            if (searchQuery) active.push({ key: 'search', value: `Search: ${searchQuery}` });

            active.forEach(filter => {
                const chip = document.createElement('span');
                chip.className = 'active-filter-chip';
                const label = document.createElement('span');
                label.textContent = filter.value;
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.dataset.removeFilter = filter.key;
                remove.setAttribute('aria-label', `Remove ${filter.value} filter`);
                remove.textContent = '×';
                chip.append(label, remove);
                container.append(chip);
            });
        }

        function escapeHTML(value) {
            return String(value).replace(/[&<>"']/g, char => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            })[char]);
        }

        function highlightMatch(value, query) {
            const escapedValue = escapeHTML(value);
            const terms = query.trim().split(/\s+/).filter(Boolean);
            if (!terms.length) return escapedValue;
            const pattern = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
            return escapedValue.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
        }

        function clearOneFilter(key) {
            if (key === 'position') activePosition = 'ALL';
            if (key === 'category') {
                activeCategory = 'ALL';
                syncMainFilterButtons('#categoryFilters .btn-filter', btn => btn.dataset.cat === 'ALL');
            } else if (key === 'tier') {
                activeTier = 'ALL';
                syncMainFilterButtons('#tierFilters .btn-filter', btn => btn.dataset.tier === 'ALL');
            } else if (key === 'search') {
                searchQuery = '';
                const input = document.getElementById('searchInput');
                if (input) input.value = '';
            }
            renderCards();
        }

        function clearFilters() {
            activePosition = 'ALL';
            activeCategory = 'ALL';
            activeTier = 'ALL';
            searchQuery = '';
            const input = document.getElementById('searchInput');
            if (input) input.value = '';
            syncMainFilterButtons('#categoryFilters .btn-filter', btn => btn.dataset.cat === 'ALL');
            syncMainFilterButtons('#tierFilters .btn-filter', btn => btn.dataset.tier === 'ALL');
            renderCards();
        }

        function renderCards() {
            const grid = document.getElementById('playstylesGrid');
            if (!grid) return;
            syncBrowseUrl();
            grid.innerHTML = '';

            const normQuery = normalizeText(searchQuery);

            const filtered = playstylesData.filter(ps => {
                const matchesCat = activeCategory === 'ALL' || ps.category === activeCategory;
                const matchesTier = activeTier === 'ALL' || ps.tier === activeTier;
                const localized = field => window.getPlaystyleLocaleText
                    ? window.getPlaystyleLocaleText(ps.name, field, ps[field])
                    : ps[field];
                const localizedCategory = window.getPlaystyleLocaleCategory
                    ? window.getPlaystyleLocaleCategory(ps.category)
                    : ps.category;
                const matchesSearch = !normQuery ||
                                      normalizeText(ps.name).includes(normQuery) ||
                                      [localized('desc'), localized('lvl1'), localized('lvl2'), localized('lvl3'), localized('activation'), localizedCategory]
                                          .some(value => value && normalizeText(value).includes(normQuery));

                return matchesCat && matchesTier && matchesSearch && (activePosition === 'ALL' || ps.positions.includes(activePosition));
            });

            updateResultCount(filtered.length);
            updateClearAllVisibility();

            const clearBtn = document.getElementById('searchClear');
            if (clearBtn) clearBtn.style.display = searchQuery ? 'flex' : 'none';

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="no-results" role="status">
                        <h3>No PlayStyles found</h3>
                        <p>Try another search or remove one of the active filters.</p>
                        <button class="empty-state-reset" type="button">Clear search and filters</button>
                    </div>
                `;
                return;
            }

            filtered.forEach((ps, index) => {
                const card = document.createElement('a');
                card.className = 'ps-card animate-on-scroll visible';
                card.setAttribute('data-ps-name', ps.name);
                if (window.siteLanguage === 'uz') card.dataset.localized = 'uz';
                card.setAttribute('aria-label', `View ${ps.name} detailed perk breakdown`);
                card.style.animation = 'cardEntrance 0.35s ease-out both';
                card.style.animationDelay = `${(index % 8) * 35}ms`;

                const tierDisplay = ps.tier === 'SPECIAL' ? 'SPECIAL' : `${ps.tier}-TIER`;
                const logo64 = `${assetPrefix}${ps.imgBase.replace('256', '64')}_0.png`;
                const localizedDesc = window.getPlaystyleLocaleText
                    ? window.getPlaystyleLocaleText(ps.name, 'desc', ps.desc)
                    : ps.desc;

                card.innerHTML = `
                    <div class="ps-card-top">
                        <img class="ps-logo-64" src="${logo64}" alt="${ps.name} logo">
                        <div class="ps-header-info">
                            <div class="ps-name">${highlightMatch(ps.name, searchQuery)}</div>
                            <div class="ps-badges">
                                <span class="badge-cat">${ps.category}</span>
                                <span class="badge-tier tier-${ps.tier}">${tierDisplay}</span>
                            </div>
                        </div>
                    </div>
                    <div class="ps-desc">“${highlightMatch(localizedDesc, searchQuery)}”</div>
                    <div class="ps-card-action">
                        <span class="view-details-btn">View details <span aria-hidden="true">→</span></span>
                    </div>
                `;

                card.href = `${playstylesPrefix}${getPlaystyleSlug(ps.name)}.html`;
                grid.appendChild(card);
            });
        }

        // Everything else initializes after DOM is ready
        document.addEventListener("DOMContentLoaded", () => {
            if (!document.getElementById('playstylesGrid')) return;

            // ── Intersection Observer for scroll animations ──
            const observerOptions = {
                root: null,
                rootMargin: '250px 0px 250px 0px',
                threshold: 0.01
            };

            window.scrollObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe static elements
            const staticAnimatable = document.querySelectorAll('.tier-row, .combo-card, .mech-card, .overview-box, .controls-panel');
            staticAnimatable.forEach((el, index) => {
                el.classList.add('animate-on-scroll');
                el.style.transitionDelay = `${(index % 5) * 80}ms`;
                window.scrollObserver.observe(el);
            });

            // Fallback safety check: reveal any elements that should be visible
            setTimeout(() => {
                document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight + 500) {
                        el.classList.add('visible');
                    }
                });
            }, 300);

            initializeBrowse(renderCards);
            syncMainFilterButtons('#categoryFilters .btn-filter', button => button.getAttribute('data-cat') === activeCategory);
            syncMainFilterButtons('#tierFilters .btn-filter', button => button.getAttribute('data-tier') === activeTier);
            renderCards();

            // Observe the initial dynamic cards too
            document.querySelectorAll('.ps-card').forEach(card => {
                window.scrollObserver.observe(card);
            });

            // ── Filter handlers ──
            document.getElementById('categoryFilters').addEventListener('click', (e) => {
                const button = e.target.closest('.btn-filter');
                if (!button) return;
                activeCategory = button.getAttribute('data-cat');
                syncMainFilterButtons('#categoryFilters .btn-filter', item => item === button);
                renderCards();
            });

            document.getElementById('tierFilters').addEventListener('click', (e) => {
                const button = e.target.closest('.btn-filter');
                if (!button) return;
                activeTier = button.getAttribute('data-tier');
                syncMainFilterButtons('#tierFilters .btn-filter', item => item === button);
                renderCards();
            });

            document.getElementById('searchInput').addEventListener('input', (e) => {
                searchQuery = e.target.value;
                renderCards();
            });

            // ── Search clear button ──
            const searchClear = document.getElementById('searchClear');
            const searchInput = document.getElementById('searchInput');

            if (searchClear && searchInput) {
                searchClear.addEventListener('click', () => {
                    searchInput.value = '';
                    searchQuery = '';
                    renderCards();
                    searchInput.focus();
                });
            }

            // Keyboard shortcut: '/' to focus search, 'Escape' to clear
            document.addEventListener('keydown', (e) => {
                if (e.key === '/' && document.activeElement !== searchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
                    e.preventDefault();
                    if (searchInput) {
                        searchInput.focus();
                        searchInput.select();
                    }
                } else if (e.key === 'Escape' && document.activeElement === searchInput) {
                    if (searchInput.value) {
                        searchInput.value = '';
                        searchQuery = '';
                        renderCards();
                    }
                    searchInput.blur();
                }
            });

            // ── Clear All Filters ──
            const clearAllBtn = document.getElementById('clearAllFilters');
            if (clearAllBtn) {
                clearAllBtn.addEventListener('click', clearFilters);
            }

            const activeFilters = document.getElementById('activeFilters');
            if (activeFilters) {
                activeFilters.addEventListener('click', event => {
                    const removeButton = event.target.closest('[data-remove-filter]');
                    if (removeButton) clearOneFilter(removeButton.dataset.removeFilter);
                });
            }

            document.getElementById('playstylesGrid').addEventListener('click', event => {
                if (event.target.closest('.empty-state-reset')) clearFilters();
            });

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

            // ── Sticky Nav — show/hide on scroll ──
            const stickyNav = document.getElementById('stickyNav');
            const headerEl = document.querySelector('header');
            let lastScrollY = 0;

            if (stickyNav && headerEl) {
                window.addEventListener('scroll', () => {
                    const headerBottom = headerEl.offsetTop + headerEl.offsetHeight;
                    const currentScrollY = window.scrollY;

                    if (currentScrollY > headerBottom) {
                        stickyNav.classList.add('visible');
                    } else {
                        stickyNav.classList.remove('visible');
                    }

                    lastScrollY = currentScrollY;
                }, { passive: true });
            }

            // ── Active nav link highlighting based on scroll position ──
            const sections = document.querySelectorAll('#overview, #tier-list, #explore, #combos, #mechanics');
            const navLinks = document.querySelectorAll('.nav-link');

            if (sections.length && navLinks.length) {
                const sectionObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const id = entry.target.id;
                            navLinks.forEach(link => {
                                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                            });
                        }
                    });
                }, { rootMargin: '-20% 0px -60% 0px' });

                sections.forEach(section => sectionObserver.observe(section));
            }

            // ── Back to Top button ──
            const backToTop = document.getElementById('backToTop');
            if (backToTop) {
                window.addEventListener('scroll', () => {
                    if (window.scrollY > 600) {
                        backToTop.classList.add('visible');
                    } else {
                        backToTop.classList.remove('visible');
                    }
                }, { passive: true });

                backToTop.addEventListener('click', () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }

            // ── Combo item: basic logo + tier colored name + click to details ──
            const comboItems = document.querySelectorAll('.combo-item[data-ps]');
            comboItems.forEach(item => {
                const psName = item.getAttribute('data-ps');
                const ps = playstylesData.find(p => normalizeText(p.name) === normalizeText(psName));
                const tier = ps ? ps.tier : 'S';
                const icon64 = ps ? `${assetPrefix}${ps.imgBase.replace('256', '64')}_0.png` : '';

                item.setAttribute('data-tier', tier);
                item.setAttribute('aria-label', `View ${psName} details on playstyles page`);

                item.innerHTML = `
                    <img class="combo-icon" src="${icon64}" alt="${psName}">
                    <span class="combo-name tier-${tier}">${psName}</span>
                `;

            });
        });
