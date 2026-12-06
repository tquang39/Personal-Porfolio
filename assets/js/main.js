/**
 * Personal Portfolio - Luong Quang Tung
 * Paginated 5-Page Engineering Workbench + Bilingual (EN/VI) Engine
 * Multi-Endpoint API Console, System Topology & GSAP Core Motion
 */

(function () {
    'use strict';

    const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const I18N = window.PORTFOLIO_I18N || { en: {}, vi: {} };
    let currentLang = localStorage.getItem('portfolio-lang') === 'vi' ? 'vi' : 'en';

    function t(key, vars) {
        const dict = I18N[currentLang] || I18N.en || {};
        let str = dict[key] || (I18N.en && I18N.en[key]) || key;
        if (vars) {
            Object.keys(vars).forEach((k) => {
                str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
            });
        }
        return str;
    }

    // ----------------------------------------------------
    // 1. Theme Toggle System (LocalStorage + System Sync)
    // ----------------------------------------------------
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.documentElement.classList.toggle('light-mode', isLight);
        if (themeIcon) {
            themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
        localStorage.setItem('theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    }

    const savedTheme = localStorage.getItem('theme') || localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(savedTheme || (systemPrefersLight ? 'light' : 'dark'));

    function toggleThemeWithAnim() {
        const nextTheme = document.documentElement.classList.contains('light-mode') ? 'dark' : 'light';
        applyTheme(nextTheme);

        if (window.gsap && !prefersReducedMotion() && themeIcon) {
            window.gsap.fromTo(
                themeIcon,
                { rotation: -90, scale: 0.75 },
                { rotation: 0, scale: 1, duration: 0.35, ease: 'back.out(1.7)', overwrite: 'auto' }
            );
        }
    }

    themeToggleBtn?.addEventListener('click', toggleThemeWithAnim);

    // ----------------------------------------------------
    // 2. Toast Notifications & Clipboard Copy
    // ----------------------------------------------------
    const toast = document.getElementById('toast');
    let toastTimeout;

    function showToast(message, type = 'success') {
        if (!toast) return;
        clearTimeout(toastTimeout);
        toast.className = `toast toast-${type} show`;
        toast.textContent = message;
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 4200);
    }

    const backToTopBtn = document.getElementById('backToTop');
    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });

    const cvBtn = document.getElementById('cvDownloadBtn');
    cvBtn?.addEventListener('click', () => {
        showToast(t('toast.cv'), 'success');
    });

    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const span = btn.querySelector('span');
                if (span) span.textContent = t('contact.copied');
                btn.classList.add('is-copied');
                showToast(t('toast.copied', { val: textToCopy }), 'success');

                setTimeout(() => {
                    if (span) span.textContent = t('contact.copy');
                    btn.classList.remove('is-copied');
                }, 2000);
            } catch (err) {
                console.error('Clipboard copy failed:', err);
                showToast(t('toast.copyFail'), 'error');
            }
        });
    });

    // ----------------------------------------------------
    // 3. Cursor-Tracked Radial Spotlight Cards
    // ----------------------------------------------------
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
        });
    });

    // ----------------------------------------------------
    // 4. 5-Page Paginated SPA Router + Mobile Nav Drawer
    // ----------------------------------------------------
    const PAGES = ['home', 'about', 'focus', 'projects', 'contact'];
    let currentPage = 'home';

    const mobileMenu = document.getElementById('sidemenu');
    const openMenuBtn = document.querySelector('.open-icon');
    const closeMenuBtn = document.querySelector('.close-icon');
    const pagerPrevBtn = document.getElementById('pagerPrevBtn');
    const pagerNextBtn = document.getElementById('pagerNextBtn');
    const pagerStatusText = document.getElementById('pagerStatusText');
    const pagerPageButtons = document.querySelectorAll('.pager-page[data-page-target]');

    function openMobileMenu() {
        mobileMenu?.classList.add('is-open');
    }

    function closeMobileMenu() {
        mobileMenu?.classList.remove('is-open');
    }

    openMenuBtn?.addEventListener('click', openMobileMenu);
    closeMenuBtn?.addEventListener('click', closeMobileMenu);

    function updateSitePagerUI() {
        const idx = Math.max(0, PAGES.indexOf(currentPage));
        if (pagerPrevBtn) pagerPrevBtn.disabled = idx <= 0;
        if (pagerNextBtn) pagerNextBtn.disabled = idx >= PAGES.length - 1;

        pagerPageButtons.forEach((btn) => {
            const target = btn.getAttribute('data-page-target');
            const isMatch = target === currentPage;
            btn.classList.toggle('is-active', isMatch);
            btn.setAttribute('aria-current', isMatch ? 'page' : 'false');
            btn.setAttribute('title', t(`nav.${target}`));
        });

        if (pagerStatusText) {
            pagerStatusText.textContent = t('pager.status', {
                current: idx + 1,
                total: PAGES.length,
                section: t(`nav.${currentPage}`)
            });
        }
    }

    function goToPage(pageId, options = {}) {
        const targetPage = PAGES.includes(pageId) ? pageId : 'home';
        const changed = targetPage !== currentPage || options.force;
        currentPage = targetPage;

        closeMobileMenu();

        document.querySelectorAll('.page-view').forEach((section) => {
            const match = section.getAttribute('data-page') === targetPage;
            section.classList.toggle('is-active', match);
        });

        document.querySelectorAll('#sidemenu a[data-page-link]').forEach((link) => {
            link.classList.toggle('active-nav', link.getAttribute('data-page-link') === targetPage);
        });

        updateSitePagerUI();

        if (!options.skipHash && window.location.hash !== `#${targetPage}`) {
            window.history.replaceState(null, '', `#${targetPage}`);
        }

        if (!options.skipScroll) {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }

        if (changed && window.gsap && !prefersReducedMotion()) {
            const activeEl = document.querySelector(`.page-view[data-page="${targetPage}"]`);
            if (activeEl) {
                window.gsap.fromTo(
                    activeEl,
                    { y: 12, autoAlpha: 0.35 },
                    { y: 0, autoAlpha: 1, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
                );
            }
        }
    }

    document.querySelectorAll('[data-page-link]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const target = link.getAttribute('data-page-link');
            if (target && PAGES.includes(target)) {
                e.preventDefault();
                goToPage(target);
            }
        });
    });

    pagerPrevBtn?.addEventListener('click', () => {
        const idx = PAGES.indexOf(currentPage);
        if (idx > 0) goToPage(PAGES[idx - 1]);
    });

    pagerNextBtn?.addEventListener('click', () => {
        const idx = PAGES.indexOf(currentPage);
        if (idx < PAGES.length - 1) goToPage(PAGES[idx + 1]);
    });

    pagerPageButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-page-target');
            if (target) goToPage(target);
        });
    });

    window.addEventListener('hashchange', () => {
        const hashPage = window.location.hash.replace('#', '').toLowerCase();
        if (PAGES.includes(hashPage) && hashPage !== currentPage) {
            goToPage(hashPage, { skipHash: true });
        }
    });

    window.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (e.altKey && e.key === 'ArrowRight') {
            const idx = PAGES.indexOf(currentPage);
            if (idx < PAGES.length - 1) {
                e.preventDefault();
                goToPage(PAGES[idx + 1]);
            }
        } else if (e.altKey && e.key === 'ArrowLeft') {
            const idx = PAGES.indexOf(currentPage);
            if (idx > 0) {
                e.preventDefault();
                goToPage(PAGES[idx - 1]);
            }
        }
    });

    // ----------------------------------------------------
    // 5. Hero Interactive System Topology Pipeline
    // ----------------------------------------------------
    const ledgerItems = document.querySelectorAll('.ledger-item');
    const topoNodes = {
        web: document.getElementById('topoNodeWeb'),
        backend: document.getElementById('topoNodeBackend'),
        math: document.getElementById('topoNodeMath')
    };
    const topoDescText = document.getElementById('topoDescText');
    const topoLatencyVal = document.getElementById('topoLatencyVal');
    let activeTopoKey = 'web';

    function activateTopologyNode(nodeKey) {
        if (!topoNodes[nodeKey]) return;
        activeTopoKey = nodeKey;

        ledgerItems.forEach((item) => {
            const active = item.getAttribute('data-node') === nodeKey;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        Object.keys(topoNodes).forEach((key) => {
            topoNodes[key]?.classList.toggle('is-active', key === nodeKey);
        });

        if (topoDescText) topoDescText.textContent = t(`topo.${nodeKey}.desc`);
        if (topoLatencyVal) topoLatencyVal.textContent = t(`topo.${nodeKey}.latency`);
    }

    ledgerItems.forEach((item) => {
        const trigger = () => activateTopologyNode(item.getAttribute('data-node'));
        item.addEventListener('click', trigger);
        item.addEventListener('mouseenter', trigger);
    });

    // ----------------------------------------------------
    // 6. About Tabs & Interactive Stack Inspector
    // ----------------------------------------------------
    const tabLinks = document.querySelectorAll('.tab-links');
    const tabContents = document.querySelectorAll('.tab-contents');

    tabLinks.forEach((button) => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            if (!targetTab) return;

            tabLinks.forEach((btn) => {
                btn.classList.remove('active-link');
                btn.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach((content) => content.classList.remove('active-tab'));

            button.classList.add('active-link');
            button.setAttribute('aria-selected', 'true');

            const targetElement = document.getElementById(targetTab);
            if (targetElement) {
                targetElement.classList.add('active-tab');
                const items = targetElement.querySelectorAll('.spec-row, .beyond-card');
                if (window.gsap && items.length && !prefersReducedMotion()) {
                    window.gsap.fromTo(
                        items,
                        { y: 8, autoAlpha: 0.4 },
                        { y: 0, autoAlpha: 1, duration: 0.28, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
                    );
                }
            }
        });
    });

    const stackChips = document.querySelectorAll('.stack-chip');
    const specRows = document.querySelectorAll('#skills .spec-row');
    const stackInspectorText = document.getElementById('stackInspectorText');
    let activeInspectorKey = 'about.chip.ts.spec';

    function updateInspectorKey(key) {
        if (!stackInspectorText || !key) return;
        activeInspectorKey = key;
        stackInspectorText.textContent = t(key);
        if (window.gsap && !prefersReducedMotion()) {
            window.gsap.fromTo(
                stackInspectorText,
                { y: 4, autoAlpha: 0.5 },
                { y: 0, autoAlpha: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
            );
        }
    }

    stackChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            stackChips.forEach((c) => c.classList.remove('is-active'));
            chip.classList.add('is-active');
            updateInspectorKey(chip.getAttribute('data-chip-key'));
        });
    });

    specRows.forEach((row) => {
        row.addEventListener('click', () => {
            specRows.forEach((r) => r.classList.remove('is-selected'));
            row.classList.add('is-selected');
            updateInspectorKey(row.getAttribute('data-skill-key'));
        });
    });

    // ----------------------------------------------------
    // 7. Projects Sub-Pagination (3 cards per set)
    // ----------------------------------------------------
    const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
    const projectsSubPager = document.getElementById('projectsSubPager');
    const PROJECTS_PER_PAGE = 3;
    let currentProjectSubPage = 1;

    function renderProjectsSubPage(pageOverride) {
        if (!projectCards.length || !projectsSubPager) return;
        const total = projectCards.length;
        const totalPages = Math.max(1, Math.ceil(total / PROJECTS_PER_PAGE));
        let page = typeof pageOverride === 'number' ? pageOverride : currentProjectSubPage;
        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;
        currentProjectSubPage = page;

        const startIdx = (page - 1) * PROJECTS_PER_PAGE;
        const endIdx = Math.min(startIdx + PROJECTS_PER_PAGE, total);

        projectCards.forEach((card, i) => {
            card.classList.toggle('is-hidden-page', i < startIdx || i >= endIdx);
        });

        projectsSubPager.innerHTML = '';
        projectsSubPager.hidden = totalPages <= 1;
        if (totalPages <= 1) return;

        const statusSpan = document.createElement('span');
        statusSpan.className = 'subpager-status';
        statusSpan.textContent = t('projects.sub.status', {
            from: startIdx + 1,
            to: endIdx,
            total,
            page,
            pages: totalPages
        });
        projectsSubPager.appendChild(statusSpan);

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'pager-btn';
        prevBtn.textContent = t('projects.sub.prev');
        prevBtn.disabled = page <= 1;
        prevBtn.addEventListener('click', () => {
            renderProjectsSubPage(page - 1);
            animateVisibleProjects();
        });
        projectsSubPager.appendChild(prevBtn);

        for (let p = 1; p <= totalPages; p++) {
            const pBtn = document.createElement('button');
            pBtn.type = 'button';
            pBtn.className = 'pager-page' + (p === page ? ' is-active' : '');
            pBtn.textContent = String(p);
            pBtn.setAttribute('aria-label', `${p}`);
            pBtn.addEventListener('click', () => {
                renderProjectsSubPage(p);
                animateVisibleProjects();
            });
            projectsSubPager.appendChild(pBtn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'pager-btn';
        nextBtn.textContent = t('projects.sub.next');
        nextBtn.disabled = page >= totalPages;
        nextBtn.addEventListener('click', () => {
            renderProjectsSubPage(page + 1);
            animateVisibleProjects();
        });
        projectsSubPager.appendChild(nextBtn);
    }

    function animateVisibleProjects() {
        const visible = projectCards.filter((c) => !c.classList.contains('is-hidden-page'));
        if (window.gsap && visible.length && !prefersReducedMotion()) {
            window.gsap.fromTo(
                visible,
                { y: 10, autoAlpha: 0.45 },
                { y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
            );
        }
    }

    // ----------------------------------------------------
    // 8. Multi-Endpoint Interactive REST API Console (Preserved)
    // ----------------------------------------------------
    const consolePresetsData = {
        ngankeo: {
            method: 'GET',
            url: '/api/v1/ngankeo/digest?schedule=21:00',
            engine: 'Workers & Hono (D1)',
            status: '200 OK · Nightly Digest',
            baseLatency: 11,
            previewImg: './assets/images/proj-ngankeo.jpg',
            json: (ms) => `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"bot"</span>: <span class="json-s">"Ngan Keo Telegram Bot"</span>,
  <span class="json-k">"digestWindow"</span>: <span class="json-s">"21:00 ICT"</span>,
  <span class="json-k">"bookmarksCount"</span>: <span class="json-n">7</span>,
  <span class="json-k">"aiTopics"</span>: [<span class="json-s">"Backend"</span>, <span class="json-s">"Applied Math"</span>, <span class="json-s">"Cloudflare Edge"</span>]
}`,
            sql: `<span class="json-k">SELECT</span> b.id, b.url, b.ai_topic, b.created_at
<span class="json-k">FROM</span> bookmarks b
<span class="json-k">WHERE</span> b.digested = <span class="json-n">0</span>
  <span class="json-k">AND</span> b.chat_id = <span class="json-s">'tquang39'</span>
<span class="json-k">ORDER BY</span> b.created_at <span class="json-k">DESC</span>;
<span class="json-s">-- Cloudflare D1 SQLite Edge Query (1.1ms)</span>`
        },
        mcdc: {
            method: 'POST',
            url: '/api/v1/aeb/evaluate-mcdc',
            engine: 'TypeScript, React & Vitest',
            status: '200 OK · 100% MC/DC Covered',
            baseLatency: 7,
            previewImg: './assets/images/proj-mcdc-aeb.png',
            json: (ms) => `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"formula"</span>: <span class="json-s">"AEB_TRIGGER = C1 &amp;&amp; (C2 || !C3)"</span>,
  <span class="json-k">"mcdcCoverage"</span>: <span class="json-s">"100% (4/4 minimal test pairs)"</span>,
  <span class="json-k">"course"</span>: <span class="json-s">"Applied Logic · VNU-HUS"</span>
}`,
            sql: `<span class="json-s">// MC/DC Independence Pairs (Vitest Verified)</span>
<span class="json-k">TEST_CASE</span> <span class="json-n">#1</span>: C1=<span class="json-n">T</span>, C2=<span class="json-n">T</span>, C3=<span class="json-n">T</span> -&gt; <span class="json-s">BRAKE_ENGAGED</span>
<span class="json-k">TEST_CASE</span> <span class="json-n">#2</span>: C1=<span class="json-n">F</span>, C2=<span class="json-n">T</span>, C3=<span class="json-n">T</span> -&gt; <span class="json-s">IDLE (Proves C1)</span>
<span class="json-k">TEST_CASE</span> <span class="json-n">#3</span>: C1=<span class="json-n">T</span>, C2=<span class="json-n">F</span>, C3=<span class="json-n">T</span> -&gt; <span class="json-s">IDLE (Proves C2)</span>
<span class="json-k">TEST_CASE</span> <span class="json-n">#4</span>: C1=<span class="json-n">T</span>, C2=<span class="json-n">F</span>, C3=<span class="json-n">F</span> -&gt; <span class="json-s">BRAKE_ENGAGED (Proves C3)</span>`
        },
        album: {
            method: 'GET',
            url: '/api/v1/album/mim-70th?era=1956-2026',
            engine: 'TypeScript, React & Vite',
            status: '200 OK · 8 Historical Chapters',
            baseLatency: 9,
            previewImg: './assets/images/proj-album-70th.png',
            json: (ms) => `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"milestone"</span>: <span class="json-s">"70 Years MIM - VNU-HUS (1956-2026)"</span>,
  <span class="json-k">"chapters"</span>: <span class="json-n">8</span>,
  <span class="json-k">"photosIndexed"</span>: <span class="json-n">59</span>,
  <span class="json-k">"repo"</span>: <span class="json-s">"tquang39/70th-anniversary-album"</span>
}`,
            sql: `<span class="json-k">SELECT</span> c.chapter_no, c.title, COUNT(p.id) <span class="json-k">AS</span> photos
<span class="json-k">FROM</span> album_chapters c
<span class="json-k">JOIN</span> archive_photos p <span class="json-k">ON</span> p.chapter_id = c.id
<span class="json-k">WHERE</span> c.year_range <span class="json-k">BETWEEN</span> <span class="json-n">1956</span> <span class="json-k">AND</span> <span class="json-n">2026</span>
<span class="json-k">GROUP BY</span> c.chapter_no;
<span class="json-s">-- 59 curated photos across 8 eras</span>`
        }
    };

    let currentPresetKey = 'ngankeo';
    const presetChips = document.querySelectorAll('.preset-chip');
    const consoleTabs = document.querySelectorAll('.console-tab-btn');
    const consoleViews = {
        response: document.getElementById('consoleViewResponse'),
        sql: document.getElementById('consoleViewSql'),
        preview: document.getElementById('consoleViewPreview')
    };

    const consoleHttpMethod = document.getElementById('consoleHttpMethod');
    const consoleEndpointUrl = document.getElementById('consoleEndpointUrl');
    const consoleJsonCode = document.getElementById('consoleJsonCode');
    const consoleSqlCode = document.getElementById('consoleSqlCode');
    const consoleEngineLabel = document.getElementById('consoleEngineLabel');
    const consoleStatusBadge = document.getElementById('consoleStatusBadge');
    const consolePreviewImg = document.getElementById('consolePreviewImg');
    const consoleImgWrap = document.getElementById('consoleImgWrap');
    const consolePreviewDom = document.getElementById('consolePreviewDom');
    const consoleReqProgress = document.getElementById('consoleReqProgress');
    const runEndpointBtn = document.getElementById('runEndpointBtn');

    function switchConsoleTab(targetView) {
        if (!targetView) return;
        consoleTabs.forEach((tabBtn) => {
            tabBtn.classList.toggle('is-active', tabBtn.getAttribute('data-console-tab') === targetView);
        });
        Object.keys(consoleViews).forEach((key) => {
            consoleViews[key]?.classList.toggle('is-active', key === targetView);
        });
    }

    consoleTabs.forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
            switchConsoleTab(tabBtn.getAttribute('data-console-tab'));
        });
    });

    let isQueryRunning = false;

    function executeConsolePreset(presetKey, showNotification = true) {
        const data = consolePresetsData[presetKey] || consolePresetsData.ngankeo;
        currentPresetKey = presetKey;

        presetChips.forEach((chip) => {
            chip.classList.toggle('is-active', chip.getAttribute('data-preset') === presetKey);
        });

        if (consoleHttpMethod) consoleHttpMethod.textContent = data.method;
        if (consoleEndpointUrl) consoleEndpointUrl.textContent = data.url;
        if (consoleEngineLabel) consoleEngineLabel.textContent = data.engine;
        if (consoleStatusBadge) consoleStatusBadge.textContent = data.status;
        if (consoleSqlCode) consoleSqlCode.innerHTML = data.sql;

        if (consolePreviewImg) {
            if (data.previewImg) {
                consolePreviewImg.src = data.previewImg;
                consolePreviewImg.hidden = false;
                if (consoleImgWrap) consoleImgWrap.hidden = false;
            } else {
                consolePreviewImg.hidden = true;
                if (consoleImgWrap) consoleImgWrap.hidden = true;
            }
        }
        if (consolePreviewDom) {
            if (typeof data.previewDom === 'function') {
                consolePreviewDom.innerHTML = data.previewDom();
                consolePreviewDom.hidden = false;
            } else {
                consolePreviewDom.hidden = true;
            }
        }

        if (isQueryRunning) return;
        isQueryRunning = true;

        const btnSpan = runEndpointBtn ? runEndpointBtn.querySelector('span') : null;
        if (btnSpan) btnSpan.textContent = t('projects.console.running');

        if (window.gsap && consoleReqProgress && !prefersReducedMotion()) {
            window.gsap.fromTo(
                consoleReqProgress,
                { scaleX: 0, autoAlpha: 1 },
                {
                    scaleX: 1,
                    duration: 0.22,
                    ease: 'power2.out',
                    onComplete: () => {
                        window.gsap.to(consoleReqProgress, { autoAlpha: 0, duration: 0.2 });
                    }
                }
            );
        }

        setTimeout(() => {
            const jitter = Math.floor(Math.random() * 5) - 2;
            const finalMs = Math.max(5, data.baseLatency + jitter);
            if (consoleJsonCode) {
                consoleJsonCode.innerHTML = data.json(finalMs);
            }
            if (window.gsap && consoleJsonCode && !prefersReducedMotion()) {
                window.gsap.fromTo(
                    consoleJsonCode,
                    { y: 6, autoAlpha: 0.45 },
                    { y: 0, autoAlpha: 1, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
                );
            }
            if (btnSpan) btnSpan.textContent = t('projects.console.send');
            isQueryRunning = false;

            if (showNotification) {
                showToast(`${data.method} ${data.url} → 200 OK (${finalMs}ms)`, 'success');
            }
        }, 180);
    }

    presetChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const key = chip.getAttribute('data-preset');
            if (key) {
                switchConsoleTab('response');
                executeConsolePreset(key, true);
            }
        });
    });

    runEndpointBtn?.addEventListener('click', () => {
        switchConsoleTab('response');
        executeConsolePreset(currentPresetKey, true);
    });

    document.querySelectorAll('[data-console-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const preset = btn.getAttribute('data-console-preset') || 'ngankeo';
            goToPage('projects');
            switchConsoleTab('response');
            setTimeout(() => executeConsolePreset(preset, true), 260);
        });
    });

    document.querySelectorAll('[data-console-tab-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-console-tab-jump') || 'sql';
            goToPage('projects');
            switchConsoleTab(tabName);
            showToast(t('toast.sqlTab'), 'success');
        });
    });

    document.getElementById('heroTestApiBtn')?.addEventListener('click', () => {
        goToPage('projects');
        switchConsoleTab('response');
        setTimeout(() => executeConsolePreset('ngankeo', true), 260);
    });

    // ----------------------------------------------------
    // 9. Language Switcher Engine (EN / VI)
    // ----------------------------------------------------
    const langToggleBtn = document.getElementById('langToggle');
    const langOpts = document.querySelectorAll('.lang-opt[data-lang-code]');

    function applyLanguage(lang, notify = false) {
        currentLang = lang === 'vi' ? 'vi' : 'en';
        document.documentElement.lang = currentLang;
        document.title = t('meta.title');
        localStorage.setItem('portfolio-lang', currentLang);

        langOpts.forEach((opt) => {
            opt.classList.toggle('is-active', opt.getAttribute('data-lang-code') === currentLang);
        });

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.setAttribute('placeholder', t(key));
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (key) el.setAttribute('aria-label', t(key));
        });

        activateTopologyNode(activeTopoKey);
        updateInspectorKey(activeInspectorKey);
        updateSitePagerUI();
        renderProjectsSubPage(currentProjectSubPage);

        if (notify) {
            showToast(t('toast.langSwitched'), 'success');
        }
    }

    function toggleLanguage() {
        applyLanguage(currentLang === 'en' ? 'vi' : 'en', true);
    }

    langToggleBtn?.addEventListener('click', toggleLanguage);

    // ----------------------------------------------------
    // 10. Command Palette Modal (Ctrl+K / Cmd+K)
    // ----------------------------------------------------
    const cmdDialog = document.getElementById('cmdDialog');
    const cmdPaletteBtn = document.getElementById('cmdPaletteBtn');
    const cmdCloseBtn = document.getElementById('cmdCloseBtn');
    const cmdSearchInput = document.getElementById('cmdSearchInput');
    const cmdItems = document.querySelectorAll('.cmd-item');

    function openCommandPalette() {
        if (!cmdDialog) return;
        cmdDialog.removeAttribute('hidden');
        if (cmdSearchInput) {
            cmdSearchInput.value = '';
            filterCommandItems('');
            setTimeout(() => cmdSearchInput.focus(), 20);
        }
    }

    function closeCommandPalette() {
        if (!cmdDialog) return;
        cmdDialog.setAttribute('hidden', '');
    }

    function filterCommandItems(query) {
        const q = query.trim().toLowerCase();
        cmdItems.forEach((item) => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(q) ? 'flex' : 'none';
        });
    }

    cmdPaletteBtn?.addEventListener('click', openCommandPalette);
    cmdCloseBtn?.addEventListener('click', closeCommandPalette);

    cmdDialog?.addEventListener('click', (e) => {
        if (e.target === cmdDialog) closeCommandPalette();
    });

    cmdSearchInput?.addEventListener('input', (e) => {
        filterCommandItems(e.target.value);
    });

    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdDialog?.hasAttribute('hidden')) {
                openCommandPalette();
            } else {
                closeCommandPalette();
            }
        } else if (e.key === 'Escape' && cmdDialog && !cmdDialog.hasAttribute('hidden')) {
            closeCommandPalette();
        }
    });

    function runCommandAction(action) {
        closeCommandPalette();
        if (action && action.startsWith('page:')) {
            goToPage(action.slice('page:'.length));
            return;
        }
        switch (action) {
            case 'preset-ngankeo':
            case 'preset-mcdc':
            case 'preset-album': {
                const preset = action.replace('preset-', '');
                goToPage('projects');
                switchConsoleTab('response');
                setTimeout(() => executeConsolePreset(preset, true), 260);
                break;
            }
            case 'download-cv':
                cvBtn?.click();
                break;
            case 'copy-email':
                navigator.clipboard?.writeText('tungquang2573@gmail.com');
                showToast(t('toast.copied', { val: 'tungquang2573@gmail.com' }), 'success');
                break;
            case 'toggle-lang':
                toggleLanguage();
                break;
            case 'toggle-theme':
                toggleThemeWithAnim();
                break;
        }
    }

    cmdItems.forEach((item) => {
        item.addEventListener('click', () => {
            runCommandAction(item.getAttribute('data-cmd-action'));
        });
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                runCommandAction(item.getAttribute('data-cmd-action'));
            }
        });
    });

    // ----------------------------------------------------
    // 11. Contact Form Topic Chips & Real-Time Validation
    // ----------------------------------------------------
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzhyYf5xhpSUc0N7jxexPf83PXnyixGeGVJtzq5eXjNBJPqFgGr7i73MEMuNoh4LQXtSg/exec';
    const contactForm = document.forms['submit-to-google-sheet'];
    const topicChips = document.querySelectorAll('.topic-chip');

    if (contactForm) {
        const nameInput = document.getElementById('formName');
        const emailInput = document.getElementById('formEmail');
        const msgInput = document.getElementById('formMessage');
        const submitBtn = document.getElementById('formSubmitBtn');
        const msgSpan = document.getElementById('msg');
        const charCounter = document.getElementById('charCounter');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const msgError = document.getElementById('msgError');

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        topicChips.forEach((chip) => {
            chip.addEventListener('click', () => {
                topicChips.forEach((c) => c.classList.remove('is-active'));
                chip.classList.add('is-active');
                const topic = chip.textContent.trim();
                if (msgInput && topic) {
                    const current = msgInput.value.trim();
                    const prefix = `[${topic}] `;
                    if (!current.startsWith('[')) {
                        msgInput.value = prefix + current;
                    } else {
                        msgInput.value = current.replace(/^\[[^\]]+\]\s*/, prefix);
                    }
                    msgInput.focus();
                    if (charCounter) {
                        charCounter.textContent = `${msgInput.value.length} / 500`;
                    }
                }
            });
        });

        function validateName() {
            const val = nameInput.value.trim();
            const isValid = val.length >= 2;
            nameInput.classList.toggle('is-invalid', !isValid);
            nameInput.classList.toggle('is-valid', isValid);
            nameError?.classList.toggle('visible', !isValid);
            return isValid;
        }

        function validateEmail() {
            const val = emailInput.value.trim();
            const isValid = emailRegex.test(val);
            emailInput.classList.toggle('is-invalid', !isValid);
            emailInput.classList.toggle('is-valid', isValid);
            emailError?.classList.toggle('visible', !isValid);
            return isValid;
        }

        function validateMessage() {
            const val = msgInput.value.trim();
            const isValid = val.length >= 10;
            msgInput.classList.toggle('is-invalid', !isValid);
            msgInput.classList.toggle('is-valid', isValid);
            msgError?.classList.toggle('visible', !isValid);
            return isValid;
        }

        nameInput?.addEventListener('blur', validateName);
        emailInput?.addEventListener('blur', validateEmail);
        msgInput?.addEventListener('blur', validateMessage);

        msgInput?.addEventListener('input', () => {
            const count = msgInput.value.length;
            if (charCounter) {
                charCounter.textContent = `${count} / 500`;
            }
            if (msgError?.classList.contains('visible') && count >= 10) {
                validateMessage();
            }
        });

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMsgValid = validateMessage();

            if (!isNameValid || !isEmailValid || !isMsgValid) {
                showToast(t('toast.formInvalid'), 'error');
                return;
            }

            if (!submitBtn) return;
            const submitBtnSpan = submitBtn.querySelector('span');

            submitBtn.disabled = true;
            nameInput.disabled = true;
            emailInput.disabled = true;
            msgInput.disabled = true;
            if (submitBtnSpan) submitBtnSpan.textContent = t('contact.form.sending');

            try {
                const response = await fetch(scriptURL, {
                    method: 'POST',
                    body: new FormData(contactForm)
                });

                if (response.ok) {
                    const successMessage = t('toast.formSuccess');
                    if (msgSpan) {
                        msgSpan.textContent = successMessage;
                        msgSpan.className = 'msg-success';
                    }
                    showToast(successMessage, 'success');
                    contactForm.reset();

                    nameInput.classList.remove('is-valid');
                    emailInput.classList.remove('is-valid');
                    msgInput.classList.remove('is-valid');
                    topicChips.forEach((c) => c.classList.remove('is-active'));
                    if (charCounter) charCounter.textContent = '0 / 500';

                    setTimeout(() => {
                        if (msgSpan) msgSpan.textContent = '';
                    }, 6000);
                } else {
                    throw new Error('Server returned error status');
                }
            } catch (error) {
                console.error('Submission failed:', error);
                const failMessage = t('toast.formFail');
                if (msgSpan) {
                    msgSpan.textContent = failMessage;
                    msgSpan.className = 'msg-error';
                }
                showToast(failMessage, 'error');
            } finally {
                submitBtn.disabled = false;
                nameInput.disabled = false;
                emailInput.disabled = false;
                msgInput.disabled = false;
                if (submitBtnSpan) submitBtnSpan.textContent = t('contact.form.submit');
            }
        });
    }

    // ----------------------------------------------------
    // 12. Initial Render & GSAP Motion
    // ----------------------------------------------------
    const initialHash = window.location.hash.replace('#', '').toLowerCase();
    applyLanguage(currentLang, false);
    goToPage(PAGES.includes(initialHash) ? initialHash : 'home', { skipHash: true, skipScroll: true, force: true });

    if (window.gsap) {
        const mm = window.gsap.matchMedia();

        mm.add(
            {
                isDesktop: '(min-width: 961px)',
                reduceMotion: '(prefers-reduced-motion: reduce)'
            },
            (context) => {
                const { isDesktop, reduceMotion } = context.conditions;
                if (reduceMotion) return;

                // Live SVG Data Packet Pulses
                window.gsap.fromTo(
                    '.topo-pulse-1',
                    { attr: { cx: 120 }, autoAlpha: 1 },
                    { attr: { cx: 230 }, autoAlpha: 0.2, duration: 1.8, repeat: -1, ease: 'power1.inOut' }
                );
                window.gsap.fromTo(
                    '.topo-pulse-2',
                    { attr: { cx: 360 }, autoAlpha: 1 },
                    { attr: { cx: 465 }, autoAlpha: 0.2, duration: 1.8, delay: 0.9, repeat: -1, ease: 'power1.inOut' }
                );
                window.gsap.fromTo(
                    '.diag-comet-1',
                    { attr: { cx: 68 }, autoAlpha: 1 },
                    { attr: { cx: 120 }, autoAlpha: 0.2, duration: 1.6, repeat: -1, ease: 'none' }
                );
                window.gsap.fromTo(
                    '.diag-comet-2',
                    { attr: { cx: 198 }, autoAlpha: 1 },
                    { attr: { cx: 250 }, autoAlpha: 0.2, duration: 1.6, delay: 0.8, repeat: -1, ease: 'none' }
                );

                // Desktop Hero Portrait Parallax & Magnetic CTAs
                if (isDesktop) {
                    const portraitStage = document.querySelector('.hero-portrait-stage');
                    const portraitImg = document.querySelector('.hero-portrait-img');
                    const chipLeft = document.querySelector('.chip-top-left');
                    const chipRight = document.querySelector('.chip-mid-right');

                    if (portraitStage && portraitImg) {
                        const imgX = window.gsap.quickTo(portraitImg, 'x', { duration: 0.45, ease: 'power3.out' });
                        const imgY = window.gsap.quickTo(portraitImg, 'y', { duration: 0.45, ease: 'power3.out' });
                        const c1X = chipLeft ? window.gsap.quickTo(chipLeft, 'x', { duration: 0.35, ease: 'power3.out' }) : null;
                        const c1Y = chipLeft ? window.gsap.quickTo(chipLeft, 'y', { duration: 0.35, ease: 'power3.out' }) : null;
                        const c2X = chipRight ? window.gsap.quickTo(chipRight, 'x', { duration: 0.35, ease: 'power3.out' }) : null;
                        const c2Y = chipRight ? window.gsap.quickTo(chipRight, 'y', { duration: 0.35, ease: 'power3.out' }) : null;

                        portraitStage.addEventListener('mousemove', (e) => {
                            const rect = portraitStage.getBoundingClientRect();
                            const relX = (e.clientX - rect.left) / rect.width - 0.5;
                            const relY = (e.clientY - rect.top) / rect.height - 0.5;
                            imgX(relX * 14);
                            imgY(relY * 10);
                            c1X?.(relX * -18);
                            c1Y?.(relY * -14);
                            c2X?.(relX * 22);
                            c2Y?.(relY * 16);
                        });

                        portraitStage.addEventListener('mouseleave', () => {
                            imgX(0);
                            imgY(0);
                            c1X?.(0);
                            c1Y?.(0);
                            c2X?.(0);
                            c2Y?.(0);
                        });
                    }

                    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
                        const xTo = window.gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
                        const yTo = window.gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });

                        btn.addEventListener('mousemove', (e) => {
                            const r = btn.getBoundingClientRect();
                            xTo((e.clientX - (r.left + r.width / 2)) * 0.18);
                            yTo((e.clientY - (r.top + r.height / 2)) * 0.22);
                        });

                        btn.addEventListener('mouseleave', () => {
                            xTo(0);
                            yTo(0);
                        });
                    });
                }
            }
        );
    }
})();
