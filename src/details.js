// ============================================================================
// FC Mobile Playstyles - Full Detailed Breakdown Controller
// ============================================================================

function updateResultCount(count) {
    const el = document.getElementById('resultCount');
    if (!el) return;
    if (count === playstylesData.length) {
        el.textContent = `Showing all ${count} playstyles in full detail`;
    } else {
        el.textContent = `Showing ${count} of ${playstylesData.length} playstyles`;
    }
}

function escapeDetailedHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
}

function highlightDetailedMatch(value, query) {
    const escapedValue = escapeDetailedHTML(value);
    const terms = query.trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return escapedValue;
    const pattern = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return escapedValue.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
}

function clearDetailedOneFilter(key) {
    if (key === 'position') activePosition = 'ALL';
    if (key === 'category') {
        activeCategory = 'ALL';
        syncDetailedFilterButtons('#categoryFilters .btn-filter', btn => btn.dataset.cat === 'ALL');
    } else if (key === 'tier') {
        activeTier = 'ALL';
        syncDetailedFilterButtons('#tierFilters .btn-filter', btn => btn.dataset.tier === 'ALL');
    } else if (key === 'search') {
        searchQuery = '';
        const input = document.getElementById('searchInput');
        if (input) input.value = '';
    }
    renderDetailedCards();
}

function clearDetailedFilters() {
    activePosition = 'ALL';
    activeCategory = 'ALL';
    activeTier = 'ALL';
    searchQuery = '';
    const input = document.getElementById('searchInput');
    if (input) input.value = '';
    syncDetailedFilterButtons('#categoryFilters .btn-filter', btn => btn.dataset.cat === 'ALL');
    syncDetailedFilterButtons('#tierFilters .btn-filter', btn => btn.dataset.tier === 'ALL');
    renderDetailedCards();
}

function syncDetailedFilterButtons(selector, isSelected) {
    document.querySelectorAll(selector).forEach(button => {
        const selected = isSelected(button);
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
    });
}

function renderDetailedCards() {
    const grid = document.getElementById('detailedGrid');
    if (!grid) return;
    syncBrowseUrl();
    grid.innerHTML = '';

    const normQuery = normalizeText(searchQuery);

    const filtered = playstylesData.filter(ps => {
        const matchesCat = activeCategory === 'ALL' || ps.category === activeCategory;
        const matchesTier = activeTier === 'ALL' || ps.tier === activeTier;

        const matchesSearch = !normQuery ||
                              normalizeText(ps.name).includes(normQuery) ||
                              normalizeText(ps.desc).includes(normQuery) ||
                              normalizeText(ps.lvl1).includes(normQuery) ||
                              normalizeText(ps.lvl2).includes(normQuery) ||
                              (ps.lvl3 && normalizeText(ps.lvl3).includes(normQuery)) ||
                              normalizeText(ps.category).includes(normQuery);

        return matchesCat && matchesTier && matchesSearch && (activePosition === 'ALL' || ps.positions.includes(activePosition));
    });

    updateResultCount(filtered.length);
    updateClearAllVisibility();

    const clearBtn = document.getElementById('searchClear');
    if (clearBtn) {
        clearBtn.style.display = searchQuery ? 'flex' : 'none';
    }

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
        card.href = `playstyles/${getPlaystyleSlug(ps.name)}.html`;
        card.setAttribute('aria-label', `View ${ps.name} details`);
        card.className = 'ps-card ps-card-detailed animate-on-scroll visible';
        card.setAttribute('data-ps-name', ps.name);
        card.id = `ps-${normalizeText(ps.name).replace(/\s+/g, '-')}`;
        card.style.animation = 'cardEntrance 0.35s ease-out both';
        card.style.animationDelay = `${(index % 8) * 40}ms`;

        const tierDisplay = `${ps.tier}-TIER`;
        const logo64 = `../assets/${ps.imgBase.replace('256', '64')}_0.png`;

        const lvl3Html = ps.lvl3
            ? `
                <div class="lvl-item">
                    <img class="lvl-icon" src="../assets/${ps.imgBase}_3.png" alt="${ps.name} Violet (Lvl 3)">
                    <div class="lvl-content">
                        <div><span class="lvl-tag lvl-tag-violet">Violet (Lvl 3)</span></div>
                        <span>${highlightDetailedMatch(ps.lvl3, searchQuery)}</span>
                    </div>
                </div>
            `
            : '';

        const recPositions = ps.positions;
        const recHtml = recPositions.length > 0
            ? `
                <div class="ps-recommended-badge">
                    <strong>Recommended Positions:</strong> ${recPositions.join(', ')}
                </div>
            `
            : '';

        card.innerHTML = `
            <div>
                <div class="ps-card-top">
                    <img class="ps-logo-64" src="${logo64}" alt="${ps.name} Logo">
                    <div class="ps-header-info">
                        <div class="ps-name">${highlightDetailedMatch(ps.name, searchQuery)}</div>
                        <div class="ps-badges">
                            <span class="badge-cat">${ps.category}</span>
                            <span class="badge-tier tier-${ps.tier}">${tierDisplay}</span>
                        </div>
                    </div>
                </div>
                <div class="ps-desc">“${highlightDetailedMatch(ps.desc, searchQuery)}”</div>
            </div>

            <div class="ps-levels">
                <div class="lvl-item">
                    <img class="lvl-icon" src="../assets/${ps.imgBase}_1.png" alt="${ps.name} Silver (Lvl 1)">
                    <div class="lvl-content">
                        <div><span class="lvl-tag lvl-tag-silver">Silver (Lvl 1)</span></div>
                        <span>${highlightDetailedMatch(ps.lvl1, searchQuery)}</span>
                    </div>
                </div>
                <div class="lvl-item">
                    <img class="lvl-icon" src="../assets/${ps.imgBase}_2.png" alt="${ps.name} Gold (Lvl 2)">
                    <div class="lvl-content">
                        <div><span class="lvl-tag lvl-tag-gold">Gold (Lvl 2)</span></div>
                        <span>${highlightDetailedMatch(ps.lvl2, searchQuery)}</span>
                    </div>
                </div>
                ${lvl3Html}
            </div>

            ${recHtml}
            <div style="margin-top: 1rem; text-align: right;">
                <span class="view-details-btn">Dedicated Page &rarr;</span>
            </div>
        `;

        grid.appendChild(card);

        if (window.scrollObserver) {
            window.scrollObserver.observe(card);
        }
    });
}

function scrollToTargetPlaystyle(targetName) {
    if (!targetName) return;
    const targetNorm = normalizeText(targetName);

    requestAnimationFrame(() => {
        setTimeout(() => {
            const allCards = document.querySelectorAll('.ps-card[data-ps-name]');
            for (const card of allCards) {
                if (normalizeText(card.getAttribute('data-ps-name')) === targetNorm) {
                    card.classList.add('visible');
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.classList.add('highlighted');
                    setTimeout(() => {
                        card.classList.remove('highlighted');
                    }, 2000);
                    return;
                }
            }
        }, 150);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    // Scroll animation observer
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
    document.querySelectorAll('.overview-box, .controls-panel').forEach(el => {
        el.classList.add('animate-on-scroll');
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

    initializeComparison();
    initializeBrowse(renderDetailedCards);

    // Initial render
    syncDetailedFilterButtons('#categoryFilters .btn-filter', button => button.getAttribute('data-cat') === activeCategory);
    syncDetailedFilterButtons('#tierFilters .btn-filter', button => button.getAttribute('data-tier') === activeTier);
    renderDetailedCards();

    // Check URL params or hash for target playstyle
    const urlParams = new URLSearchParams(window.location.search);
    const targetPsParam = urlParams.get('ps');
    const hash = window.location.hash ? decodeURIComponent(window.location.hash.substring(1).replace(/-/g, ' ')) : null;
    const initialTarget = targetPsParam || hash;

    if (initialTarget && playstylesData.some(ps => normalizeText(ps.name) === normalizeText(initialTarget))) {
        scrollToTargetPlaystyle(initialTarget);
    }

    // Filter handlers
    document.getElementById('categoryFilters').addEventListener('click', (e) => {
        const button = e.target.closest('.btn-filter');
        if (!button) return;
        activeCategory = button.getAttribute('data-cat');
        syncDetailedFilterButtons('#categoryFilters .btn-filter', item => item === button);
        renderDetailedCards();
    });

    document.getElementById('tierFilters').addEventListener('click', (e) => {
        const button = e.target.closest('.btn-filter');
        if (!button) return;
        activeTier = button.getAttribute('data-tier');
        syncDetailedFilterButtons('#tierFilters .btn-filter', item => item === button);
        renderDetailedCards();
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderDetailedCards();
    });

    const searchClear = document.getElementById('searchClear');
    const searchInput = document.getElementById('searchInput');

    if (searchClear && searchInput) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            renderDetailedCards();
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
                renderDetailedCards();
            }
            searchInput.blur();
        }
    });

    const clearAllBtn = document.getElementById('clearAllFilters');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', clearDetailedFilters);
    }

    const activeFilters = document.getElementById('activeFilters');
    if (activeFilters) {
        activeFilters.addEventListener('click', event => {
            const removeButton = event.target.closest('[data-remove-filter]');
            if (removeButton) clearDetailedOneFilter(removeButton.dataset.removeFilter);
        });
    }

    document.getElementById('detailedGrid').addEventListener('click', event => {
        if (event.target.closest('.empty-state-reset')) clearDetailedFilters();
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

    // Sticky Nav visibility
    const stickyNav = document.getElementById('stickyNav');
    const headerEl = document.querySelector('header');
    if (stickyNav && headerEl) {
        window.addEventListener('scroll', () => {
            const headerBottom = headerEl.offsetTop + headerEl.offsetHeight;
            if (window.scrollY > headerBottom) {
                stickyNav.classList.add('visible');
            } else {
                stickyNav.classList.remove('visible');
            }
        }, { passive: true });
    }

    // Back to Top button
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
});

function initializeComparison() {
    const first = document.getElementById('compareFirst');
    const second = document.getElementById('compareSecond');
    const level = document.getElementById('compareLevel');
    const table = document.querySelector('.compare-table');
    const styles = [...playstylesData].sort((a, b) => a.name.localeCompare(b.name));

    for (const style of styles) {
        first.add(new Option(style.name, style.name));
        second.add(new Option(style.name, style.name));
    }
    first.value = 'Finesse Expert';
    second.value = 'Power Shot';

    function renderComparison() {
        const pair = [first, second].map(select => styles[select.selectedIndex]);
        for (const [select, other] of [[first, second], [second, first]]) {
            for (const option of select.options) option.disabled = option.value === other.value;
        }
        table.tHead.innerHTML = `<tr><td></td>${pair.map(ps =>
            `<th scope="col"><a href="playstyles/${getPlaystyleSlug(ps.name)}.html">${escapeHTML(ps.name)}</a></th>`
        ).join('')}</tr>`;
        const fields = [
            [level.selectedOptions[0].text + ' perk', ps => ps[level.value] || 'Unavailable'],
            ['Activation', ps => ps.activation],
            ['Positions', ps => ps.positions.join(', ')]
        ];
        table.tBodies[0].innerHTML = fields.map(([label, value]) =>
            `<tr><th scope="row">${label}</th>${pair.map(ps => `<td>${escapeHTML(value(ps))}</td>`).join('')}</tr>`
        ).join('');
    }

    for (const select of [first, second, level]) select.addEventListener('change', renderComparison);
    renderComparison();
}
