/**
 * Personal Portfolio - Luong Quang Tung
 * Engineered with GSAP (gsap.matchMedia, ScrollTrigger, quickTo, SVG pulses)
 * Interactive Multi-Endpoint API Console, System Topology Diagrams & Command Palette.
 */

(function () {
    'use strict';

    const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    // 2. Cursor-Tracked Radial Spotlight Cards
    // ----------------------------------------------------
    const spotlightCards = document.querySelectorAll('[data-spotlight]');
    spotlightCards.forEach((card) => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--spot-x', `${x}px`);
            card.style.setProperty('--spot-y', `${y}px`);
        });
    });

    // ----------------------------------------------------
    // 3. Navigation Dock, Mobile Drawer & Smooth Scroll
    // ----------------------------------------------------
    const navbar = document.querySelector('.site-nav');
    const mobileMenu = document.getElementById('sidemenu');
    const openMenuBtn = document.querySelector('.open-icon');
    const closeMenuBtn = document.querySelector('.close-icon');

    function openMobileMenu() {
        mobileMenu?.classList.add('is-open');
    }

    function closeMobileMenu() {
        mobileMenu?.classList.remove('is-open');
    }

    openMenuBtn?.addEventListener('click', openMobileMenu);
    closeMenuBtn?.addEventListener('click', closeMobileMenu);

    function smoothScrollToSelector(selector) {
        const targetElement = document.querySelector(selector);
        if (!targetElement) return;
        closeMobileMenu();

        const navHeight = navbar ? navbar.offsetHeight + 16 : 80;
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - navHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            if (document.querySelector(targetId)) {
                e.preventDefault();
                smoothScrollToSelector(targetId);
            }
        });
    });

    // ----------------------------------------------------
    // 4. Hero Interactive System Topology Pipeline
    // ----------------------------------------------------
    const ledgerItems = document.querySelectorAll('.ledger-item');
    const topoNodes = {
        backend: document.getElementById('topoNodeBackend'),
        storage: document.getElementById('topoNodeStorage'),
        analytics: document.getElementById('topoNodeAnalytics')
    };
    const topologyStatusText = document.getElementById('topologyStatusText');

    const topologySpecs = {
        backend: {
            desc: 'Spring Boot 3.x RESTful API & JPA Hibernate',
            latency: '12ms'
        },
        storage: {
            desc: 'MySQL & PostgreSQL Normalized 3NF with B-Tree Indexes',
            latency: '0.84ms'
        },
        analytics: {
            desc: 'R Studio Random Forest (AUC 0.93) & O(N log N) Solver',
            latency: '8ms'
        }
    };

    function activateTopologyNode(nodeKey) {
        const spec = topologySpecs[nodeKey];
        if (!spec) return;

        ledgerItems.forEach((item) => {
            const active = item.getAttribute('data-node') === nodeKey;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        Object.keys(topoNodes).forEach((key) => {
            topoNodes[key]?.classList.toggle('is-active', key === nodeKey);
        });

        if (topologyStatusText) {
            topologyStatusText.innerHTML = `<span>Active layer: <b>${spec.desc}</b></span><span class="status-pill">Latency: ${spec.latency}</span>`;
        }
    }

    ledgerItems.forEach((item) => {
        const trigger = () => activateTopologyNode(item.getAttribute('data-node'));
        item.addEventListener('click', trigger);
        item.addEventListener('mouseenter', trigger);
    });

    // ----------------------------------------------------
    // 5. Workbench Tab Switcher & Stack Inspector (#about)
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

                const rows = targetElement.querySelectorAll('.spec-row');
                if (window.gsap && rows.length && !prefersReducedMotion()) {
                    window.gsap.fromTo(
                        rows,
                        { y: 8, autoAlpha: 0.4 },
                        { y: 0, autoAlpha: 1, duration: 0.28, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
                    );
                }

                if (window.ScrollTrigger) {
                    window.ScrollTrigger.refresh();
                }
            }
        });
    });

    // Interactive Stack Inspector inside Skills tab
    const stackChips = document.querySelectorAll('.stack-chip');
    const specRows = document.querySelectorAll('#skills .spec-row');
    const stackInspectorText = document.getElementById('stackInspectorText');

    function updateInspectorText(text) {
        if (!stackInspectorText || !text) return;
        stackInspectorText.textContent = text;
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
            updateInspectorText(chip.getAttribute('data-chip-spec'));
        });
    });

    specRows.forEach((row) => {
        row.addEventListener('click', () => {
            specRows.forEach((r) => r.classList.remove('is-selected'));
            row.classList.add('is-selected');
            updateInspectorText(row.getAttribute('data-skill-spec'));
        });
    });

    // ----------------------------------------------------
    // 6. Toast Notifications & Clipboard Copy Utility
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
        showToast('CV download started.', 'success');
    });

    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const span = btn.querySelector('span');
                const originalText = span ? span.textContent : 'Copy';
                if (span) span.textContent = 'Copied!';
                btn.classList.add('is-copied');
                showToast(`Copied ${textToCopy} to clipboard!`, 'success');

                setTimeout(() => {
                    if (span) span.textContent = originalText;
                    btn.classList.remove('is-copied');
                }, 2000);
            } catch (err) {
                console.error('Clipboard copy failed:', err);
                showToast('Unable to copy to clipboard.', 'error');
            }
        });
    });

    // ----------------------------------------------------
    // 7. Multi-Endpoint Interactive REST API Console
    // ----------------------------------------------------
    function escapeHtmlValue(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getSortedPosts() {
        const registry = window.POSTS_REGISTRY || [];
        return registry.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
    }

    function getSiteRootPrefix() {
        return window.location.pathname.includes('/posts/') ? '../' : './';
    }

    function buildPostsPayload(ms) {
        const posts = getSortedPosts();
        const limit = 3;
        const totalPages = Math.max(1, Math.ceil(posts.length / limit));
        const pageRows = posts.slice(0, limit).map((post) => {
            const tags = post.tags.map(escapeHtmlValue).join('", "');
            return `    { <span class="json-k">"entry"</span>: <span class="json-s">"${post.entryNo}"</span>, <span class="json-k">"title"</span>: <span class="json-s">"${escapeHtmlValue(post.title)}"</span>, <span class="json-k">"readingTime"</span>: <span class="json-n">${post.readingTime}</span>, <span class="json-k">"tags"</span>: [<span class="json-s">"${tags}"</span>] }`;
        }).join(',\n');
        return `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"endpoint"</span>: <span class="json-s">"DevLogController.findAll(Pageable)"</span>,
  <span class="json-k">"page"</span>: <span class="json-n">1</span>,
  <span class="json-k">"totalPages"</span>: <span class="json-n">${totalPages}</span>,
  <span class="json-k">"totalElements"</span>: <span class="json-n">${posts.length}</span>,
  <span class="json-k">"data"</span>: [
${pageRows}
  ]
}`;
    }

    function buildPostsPreviewDom() {
        return getSortedPosts().slice(0, 3).map((post) => `
        <div class="console-entry-mini">
            <span class="console-entry-mini-no">${post.entryNo}</span>
            <span class="console-entry-mini-title">${escapeHtmlValue(post.title)}</span>
            <span class="console-entry-mini-meta">${post.readingTime} min</span>
        </div>`).join('');
    }

    const consolePresetsData = {
        quiz: {
            method: 'GET',
            url: '/api/v1/quiz/generate?category=algorithms',
            engine: 'Spring Boot 3.x',
            status: '200 OK · ACID Enforced',
            baseLatency: 14,
            previewImg: './image/IMG_0101.PNG',
            json: (ms) => `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"quizId"</span>: <span class="json-s">"qz-8421b"</span>,
  <span class="json-k">"questions"</span>: [
    { <span class="json-k">"id"</span>: <span class="json-n">101</span>, <span class="json-k">"type"</span>: <span class="json-s">"BINARY_TREE"</span>, <span class="json-k">"difficulty"</span>: <span class="json-s">"MEDIUM"</span> },
    { <span class="json-k">"id"</span>: <span class="json-n">102</span>, <span class="json-k">"type"</span>: <span class="json-s">"GRAPH_BFS"</span>, <span class="json-k">"difficulty"</span>: <span class="json-s">"HARD"</span> }
  ]
}`,
            sql: `<span class="json-k">SELECT</span> q.id, q.title, q.difficulty
<span class="json-k">FROM</span> questions q
<span class="json-k">JOIN</span> quiz_categories c <span class="json-k">ON</span> q.cat_id = c.id
<span class="json-k">WHERE</span> c.code = <span class="json-s">'ALGO'</span>
<span class="json-k">ORDER BY</span> RAND()
<span class="json-k">LIMIT</span> <span class="json-n">10</span>;
<span class="json-s">-- Index: idx_quiz_cat (0.84ms)</span>`
        },
        warning: {
            method: 'POST',
            url: '/api/v1/academic/predict-warning',
            engine: 'R Studio · Random Forest',
            status: '200 OK · AUC 0.93',
            baseLatency: 19,
            previewImg: './image/pj2.png',
            json: (ms) => `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"model"</span>: <span class="json-s">"RandomForest_v2 (500 trees)"</span>,
  <span class="json-k">"aucScore"</span>: <span class="json-n">0.93</span>,
  <span class="json-k">"prediction"</span>: {
    <span class="json-k">"studentId"</span>: <span class="json-s">"HUS-230014"</span>,
    <span class="json-k">"riskLevel"</span>: <span class="json-s">"EARLY_INTERVENTION"</span>,
    <span class="json-k">"confidence"</span>: <span class="json-n">0.914</span>
  }
}`,
            sql: `<span class="json-k">SELECT</span> s.student_id, s.gpa_delta, s.attendance_rate
<span class="json-k">FROM</span> academic_records s
<span class="json-k">WHERE</span> s.semester = <span class="json-s">'2025-1'</span>
  <span class="json-k">AND</span> s.credits_attempted &gt;= <span class="json-n">15</span>;
<span class="json-s">-- R Studio Feature Pipeline: 500 trees evaluated</span>`
        },
        optimize: {
            method: 'POST',
            url: '/api/v1/optimize/complexity-solver',
            engine: 'Java · Algorithmic Core',
            status: '200 OK · O(N log N)',
            baseLatency: 8,
            previewImg: './image/chillguy.png',
            json: (ms) => `{
  <span class="json-k">"status"</span>: <span class="json-n">200</span>,
  <span class="json-k">"latency"</span>: <span class="json-s">"${ms}ms"</span>,
  <span class="json-k">"complexityBefore"</span>: <span class="json-s">"O(2^N) · 1420ms"</span>,
  <span class="json-k">"complexityAfter"</span>: <span class="json-s">"O(N log N) · ${ms}ms"</span>,
  <span class="json-k">"speedupFactor"</span>: <span class="json-s">"99.4% reduction"</span>,
  <span class="json-k">"memorySaved"</span>: <span class="json-s">"64.2%"</span>
}`,
            sql: `<span class="json-k">EXPLAIN ANALYZE</span>
<span class="json-k">WITH</span> sorted_nodes <span class="json-k">AS</span> (
  <span class="json-k">SELECT</span> node_id, weight <span class="json-k">FROM</span> workload_graph
  <span class="json-k">ORDER BY</span> weight <span class="json-k">ASC</span>
)
<span class="json-k">SELECT</span> COUNT(*) <span class="json-k">FROM</span> sorted_nodes;
<span class="json-s">-- Execution Time: 0.62ms (O(N log N) merge-index)</span>`
        },
        posts: {
            method: 'GET',
            url: '/api/v1/posts?page=1&limit=3',
            engine: 'Spring Boot 3.x · Dev Log Service',
            status: '200 OK · 4 entries',
            baseLatency: 11,
            previewHtml: true,
            json: (ms) => buildPostsPayload(ms),
            sql: `<span class="json-k">SELECT</span> entry_no, title, reading_time, published_at
<span class="json-k">FROM</span> dev_log_entries
<span class="json-k">WHERE</span> is_published = <span class="json-k">TRUE</span>
<span class="json-k">ORDER BY</span> published_at <span class="json-k">DESC</span>
<span class="json-k">LIMIT</span> <span class="json-n">3</span> <span class="json-k">OFFSET</span> <span class="json-n">0</span>;
<span class="json-s">-- Page 1/2 · 4 rows total · idx_devlog_published</span>`
        }
    };

    let currentPresetKey = 'quiz';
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
    const consolePreviewDom = document.getElementById('consolePreviewDom');
    const consoleReqProgress = document.getElementById('consoleReqProgress');
    const runEndpointBtn = document.getElementById('runEndpointBtn');

    function switchConsoleTab(targetView) {
        if (!targetView) return;
        consoleTabs.forEach((t) => {
            t.classList.toggle('is-active', t.getAttribute('data-console-tab') === targetView);
        });
        Object.keys(consoleViews).forEach((key) => {
            consoleViews[key]?.classList.toggle('is-active', key === targetView);
        });
    }

    consoleTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            switchConsoleTab(tab.getAttribute('data-console-tab'));
        });
    });

    let isQueryRunning = false;

    function executeConsolePreset(presetKey, showNotification = true) {
        const data = consolePresetsData[presetKey] || consolePresetsData.quiz;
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
            } else {
                consolePreviewImg.hidden = true;
            }
        }
        if (consolePreviewDom) {
            const useDomPreview = Boolean(data.previewHtml);
            consolePreviewDom.hidden = !useDomPreview;
            if (useDomPreview) consolePreviewDom.innerHTML = buildPostsPreviewDom();
        }

        if (isQueryRunning) return;
        isQueryRunning = true;

        const btnSpan = runEndpointBtn ? runEndpointBtn.querySelector('span') : null;
        if (btnSpan) btnSpan.textContent = 'Running';

        if (window.gsap && consoleReqProgress && !prefersReducedMotion()) {
            window.gsap.fromTo(
                consoleReqProgress,
                { scaleX: 0, autoAlpha: 1 },
                { scaleX: 1, duration: 0.22, ease: 'power2.out', onComplete: () => {
                    window.gsap.to(consoleReqProgress, { autoAlpha: 0, duration: 0.2 });
                }}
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
            if (btnSpan) btnSpan.textContent = 'Send';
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

    // External Triggers that jump to API Console and load a preset
    document.querySelectorAll('[data-console-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const preset = btn.getAttribute('data-console-preset') || 'quiz';
            smoothScrollToSelector('#quizApiConsole');
            switchConsoleTab('response');
            setTimeout(() => executeConsolePreset(preset, true), 320);
        });
    });

    document.querySelectorAll('[data-console-tab-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-console-tab-jump') || 'sql';
            smoothScrollToSelector('#quizApiConsole');
            switchConsoleTab(tabName);
            showToast('Switched console to SQL schema view.', 'success');
        });
    });

    const heroTestApiBtn = document.getElementById('heroTestApiBtn');
    heroTestApiBtn?.addEventListener('click', () => {
        smoothScrollToSelector('#quizApiConsole');
        switchConsoleTab('response');
        setTimeout(() => executeConsolePreset('quiz', true), 350);
    });

    // ----------------------------------------------------
    // 7b. Command Palette — inject Dev Log entries from registry
    // (must run here so module 8 binds click handlers to them)
    // ----------------------------------------------------
    (function injectPostCommands() {
        const cmdList = document.getElementById('cmdList');
        if (!cmdList || !window.POSTS_REGISTRY) return;
        getSortedPosts().forEach((post) => {
            const li = document.createElement('li');
            li.className = 'cmd-item';
            li.setAttribute('role', 'option');
            li.setAttribute('tabindex', '0');
            li.setAttribute('data-cmd-action', `open-post:${post.slug}`);
            li.innerHTML = `<span class="cmd-item-left"><i class="fa-solid fa-feather"></i> Read: ${escapeHtmlValue(post.title)} (ENTRY ${post.entryNo})</span><span class="cmd-item-tag">Dev Log</span>`;
            cmdList.appendChild(li);
        });
    })();

    // ----------------------------------------------------
    // 8. Command Palette Modal (Ctrl+K / Cmd+K)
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
        if (action && action.startsWith('open-post:')) {
            const slug = action.slice('open-post:'.length);
            window.location.href = getSiteRootPrefix() + 'posts/' + slug + '.html';
            return;
        }
        switch (action) {
            case 'preset-quiz':
                smoothScrollToSelector('#quizApiConsole');
                switchConsoleTab('response');
                setTimeout(() => executeConsolePreset('quiz', true), 300);
                break;
            case 'preset-warning':
                smoothScrollToSelector('#quizApiConsole');
                switchConsoleTab('response');
                setTimeout(() => executeConsolePreset('warning', true), 300);
                break;
            case 'preset-optimize':
                smoothScrollToSelector('#quizApiConsole');
                switchConsoleTab('response');
                setTimeout(() => executeConsolePreset('optimize', true), 300);
                break;
            case 'download-cv':
                cvBtn?.click();
                break;
            case 'copy-email':
                navigator.clipboard?.writeText('tungquang2573@gmail.com');
                showToast('Copied tungquang2573@gmail.com to clipboard!', 'success');
                break;
            case 'toggle-theme':
                toggleThemeWithAnim();
                break;
            case 'goto-contact':
                smoothScrollToSelector('#contact');
                break;
            case 'open-blog':
                window.location.href = getSiteRootPrefix() + 'blog.html';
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
    // 9. Contact Form Topic Chips & Real-Time Validation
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
                const topic = chip.getAttribute('data-topic');
                if (msgInput && topic) {
                    const current = msgInput.value.trim();
                    const prefix = `[Inquiry: ${topic}] `;
                    if (!current.startsWith('[Inquiry:')) {
                        msgInput.value = prefix + current;
                    } else {
                        msgInput.value = current.replace(/^\[Inquiry:[^\]]+\]\s*/, prefix);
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
                showToast('Please correct the highlighted fields before submitting.', 'error');
                return;
            }

            if (!submitBtn) return;
            const submitBtnSpan = submitBtn.querySelector('span');
            const originalText = submitBtnSpan ? submitBtnSpan.textContent : 'Submit';

            submitBtn.disabled = true;
            nameInput.disabled = true;
            emailInput.disabled = true;
            msgInput.disabled = true;
            if (submitBtnSpan) submitBtnSpan.textContent = 'Sending...';

            try {
                const response = await fetch(scriptURL, {
                    method: 'POST',
                    body: new FormData(contactForm)
                });

                if (response.ok) {
                    const successMessage = "Thanks for submitting your message. I'll get back to you soon.";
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
                const failMessage = 'Could not send automatically. Please email tungquang2573@gmail.com directly.';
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
                if (submitBtnSpan) submitBtnSpan.textContent = originalText;
            }
        });
    }

    // ----------------------------------------------------
    // 10. Dev Log & Blog System (registry-driven renderers)
    // ----------------------------------------------------
    function formatDateDisplay(iso) {
        if (!iso) return '';
        const parts = iso.split('-');
        return parts.length === 3 ? `${parts[0]}.${parts[1]}.${parts[2]}` : iso;
    }

    function createEntryRow(post) {
        const link = document.createElement('a');
        link.className = 'devlog-entry';
        link.href = getSiteRootPrefix() + post.file;
        link.innerHTML = `
            <span class="devlog-entry-no">ENTRY ${post.entryNo}</span>
            <span class="devlog-entry-main">
                <span class="devlog-entry-title">${escapeHtmlValue(post.title)}</span>
                <span class="devlog-entry-excerpt">${escapeHtmlValue(post.excerpt)}</span>
                <span class="devlog-entry-meta">
                    <span>${formatDateDisplay(post.date)}</span>
                    <span>·</span>
                    <span>${post.readingTime} min read</span>
                    <span>·</span>
                    <span>${escapeHtmlValue(post.tags.join(' / '))}</span>
                </span>
            </span>
            <span class="devlog-entry-arrow" aria-hidden="true">→</span>`;
        return link;
    }

    function renderDevlogLatest() {
        const container = document.getElementById('devlogLatest');
        if (!container) return;
        container.innerHTML = '';
        getSortedPosts().slice(0, 3).forEach((post) => {
            container.appendChild(createEntryRow(post));
        });
    }

    function renderBlogArchive(pageOverride) {
        const listEl = document.getElementById('blogList');
        const pagerEl = document.getElementById('blogPager');
        const kickerEl = document.getElementById('blogKicker');
        if (!listEl || !pagerEl) return;

        const posts = getSortedPosts();
        const perPage = window.POSTS_PER_PAGE || 3;
        const totalPages = Math.max(1, Math.ceil(posts.length / perPage));

        let page = typeof pageOverride === 'number'
            ? pageOverride
            : parseInt(new URLSearchParams(window.location.search).get('page'), 10);
        if (!Number.isFinite(page) || page < 1 || page > totalPages) page = 1;

        const start = (page - 1) * perPage;
        const pagePosts = posts.slice(start, start + perPage);

        listEl.innerHTML = '';
        if (!pagePosts.length) {
            listEl.innerHTML = '<p class="blog-empty">// no entries yet — dev log is warming up</p>';
        } else {
            pagePosts.forEach((post) => listEl.appendChild(createEntryRow(post)));
        }

        if (kickerEl) {
            kickerEl.textContent = `GET /api/v1/posts?page=${page}&limit=${perPage}`;
        }

        pagerEl.innerHTML = '';
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'pager-btn';
        prevBtn.innerHTML = '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Prev';
        prevBtn.disabled = page <= 1;
        prevBtn.addEventListener('click', () => goToBlogPage(page - 1));

        const center = document.createElement('div');
        center.className = 'pager-center';
        const status = document.createElement('span');
        status.className = 'pager-status';
        status.textContent = `${posts.length} entries · page ${page} of ${totalPages}`;
        const pages = document.createElement('div');
        pages.className = 'pager-pages';
        for (let p = 1; p <= totalPages; p++) {
            const pageBtn = document.createElement('button');
            pageBtn.type = 'button';
            pageBtn.className = 'pager-page' + (p === page ? ' is-active' : '');
            pageBtn.textContent = String(p);
            pageBtn.setAttribute('aria-label', `Page ${p}`);
            pageBtn.addEventListener('click', () => goToBlogPage(p));
            pages.appendChild(pageBtn);
        }
        center.appendChild(status);
        center.appendChild(pages);

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'pager-btn';
        nextBtn.innerHTML = 'Next <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
        nextBtn.disabled = page >= totalPages;
        nextBtn.addEventListener('click', () => goToBlogPage(page + 1));

        pagerEl.appendChild(prevBtn);
        pagerEl.appendChild(center);
        pagerEl.appendChild(nextBtn);

        const url = new URL(window.location.href);
        if (page === 1) {
            url.searchParams.delete('page');
        } else {
            url.searchParams.set('page', String(page));
        }
        window.history.replaceState({}, '', url);
    }

    function goToBlogPage(page) {
        renderBlogArchive(page);
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        const rows = document.querySelectorAll('#blogList .devlog-entry');
        if (window.gsap && rows.length && !prefersReducedMotion()) {
            window.gsap.fromTo(
                rows,
                { y: 10, autoAlpha: 0.4 },
                { y: 0, autoAlpha: 1, duration: 0.3, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
            );
        }
    }

    function buildPostPagerLink(post, dirLabel, isNext) {
        const link = document.createElement('a');
        link.className = 'post-pager-link' + (isNext ? ' is-next' : '');
        link.href = getSiteRootPrefix() + post.file;
        link.innerHTML = `
            <span class="post-pager-dir">${dirLabel}</span>
            <span class="post-pager-title">${escapeHtmlValue(post.title)}</span>`;
        return link;
    }

    function renderPostPager() {
        const pagerEl = document.getElementById('postPager');
        const slug = document.body.getAttribute('data-post-slug');
        if (!pagerEl || !slug) return;

        const posts = getSortedPosts();
        const index = posts.findIndex((p) => p.slug === slug);
        if (index === -1) return;

        // posts are sorted newest-first: index-1 is newer, index+1 is older
        const older = posts[index + 1];
        const newer = posts[index - 1];

        const olderSlot = document.createElement('div');
        olderSlot.appendChild(older ? buildPostPagerLink(older, '← Older entry', false) : Object.assign(document.createElement('div'), { className: 'post-pager-link post-pager-empty' }));

        const newerSlot = document.createElement('div');
        newerSlot.appendChild(newer ? buildPostPagerLink(newer, 'Newer entry →', true) : Object.assign(document.createElement('div'), { className: 'post-pager-link post-pager-empty' }));

        pagerEl.appendChild(olderSlot);
        pagerEl.appendChild(newerSlot);
    }

    function initReadingProgress() {
        const bar = document.getElementById('readingProgress');
        if (!bar) return;
        const update = () => {
            const doc = document.documentElement;
            const max = doc.scrollHeight - window.innerHeight;
            const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
            bar.style.transform = `scaleX(${ratio})`;
        };
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    renderDevlogLatest();
    renderBlogArchive();
    renderPostPager();
    initReadingProgress();

    // ----------------------------------------------------
    // 11. GSAP Core, ScrollTrigger, SVG Pulses & Magnetic Controls
    // ----------------------------------------------------
    if (window.gsap) {
        if (window.ScrollTrigger) {
            window.gsap.registerPlugin(window.ScrollTrigger);
        }

        const mm = window.gsap.matchMedia();

        mm.add(
            {
                isDesktop: '(min-width: 961px)',
                isMobile: '(max-width: 960px)',
                reduceMotion: '(prefers-reduced-motion: reduce)'
            },
            (context) => {
                const { isDesktop, reduceMotion } = context.conditions;
                if (reduceMotion) return;

                // 1) Top Scroll Bar & Left Telemetry Spine Fill
                if (window.ScrollTrigger) {
                    window.gsap.to('#scrollProgress', {
                        scaleX: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: document.documentElement,
                            start: 'top top',
                            end: 'bottom bottom',
                            scrub: 0.15
                        }
                    });

                    window.gsap.to('#spineFill', {
                        scaleY: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: document.documentElement,
                            start: 'top top',
                            end: 'bottom bottom',
                            scrub: 0.15
                        }
                    });

                    // 2) Active Navigation & Telemetry Spine Nodes on Scroll
                    const sections = ['header', 'about', 'services', 'portfolio', 'devlog', 'contact'];
                    sections.forEach((secId) => {
                        const sec = document.getElementById(secId);
                        const navLink = document.querySelector(`#sidemenu a[href="#${secId}"]`);
                        const spineNode = document.querySelector(`.spine-node[data-spine="${secId}"]`);
                        if (sec) {
                            window.ScrollTrigger.create({
                                trigger: sec,
                                start: 'top 55%',
                                end: 'bottom 55%',
                                onToggle: (self) => {
                                    if (self.isActive) {
                                        document.querySelectorAll('#sidemenu a').forEach((l) => l.classList.remove('active-nav'));
                                        navLink?.classList.add('active-nav');
                                        document.querySelectorAll('.spine-node').forEach((n) => n.classList.remove('is-active'));
                                        spineNode?.classList.add('is-active');
                                    }
                                }
                            });
                        }
                    });

                    // 3) Section Headers Reveal
                    document.querySelectorAll('section:not(#header)').forEach((sec) => {
                        const title = sec.querySelector('.section-title');
                        const label = sec.querySelector('.section-label');
                        if (title) {
                            window.gsap.fromTo(
                                [title, label].filter(Boolean),
                                { y: 20, autoAlpha: 0.35 },
                                {
                                    y: 0,
                                    autoAlpha: 1,
                                    duration: 0.55,
                                    stagger: 0.08,
                                    ease: 'power2.out',
                                    scrollTrigger: {
                                        trigger: sec,
                                        start: 'top 85%',
                                        toggleActions: 'play none none none'
                                    },
                                    clearProps: 'transform,opacity,visibility'
                                }
                            );
                        }
                    });

                    // 4) Staggered Service Blueprint Cards
                    const serviceCards = document.querySelectorAll('.service-card');
                    if (serviceCards.length) {
                        window.gsap.fromTo(
                            serviceCards,
                            { y: 22, autoAlpha: 0.4 },
                            {
                                y: 0,
                                autoAlpha: 1,
                                duration: 0.55,
                                stagger: 0.1,
                                ease: 'power2.out',
                                scrollTrigger: {
                                    trigger: '.services-bento',
                                    start: 'top 85%',
                                    toggleActions: 'play none none none'
                                },
                                clearProps: 'transform,opacity,visibility'
                            }
                        );
                    }

                    // 5) Staggered Portfolio Items
                    const workItems = document.querySelectorAll('.work-item-featured, .work-item');
                    if (workItems.length) {
                        window.gsap.fromTo(
                            workItems,
                            { y: 24, autoAlpha: 0.4 },
                            {
                                y: 0,
                                autoAlpha: 1,
                                duration: 0.6,
                                stagger: 0.12,
                                ease: 'power2.out',
                                scrollTrigger: {
                                    trigger: '.work-showcase',
                                    start: 'top 82%',
                                    toggleActions: 'play none none none'
                                },
                                clearProps: 'transform,opacity,visibility'
                            }
                        );
                    }
                }

                // 6) Live SVG Data Packet Pulses (Hero Topology & Service Diagrams)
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

                // 7) Hero Stage Entrance
                window.gsap.fromTo(
                    ['.hero-title', '.hero-meta', '.hero-copy', '.hero-actions', '.hero-topology'],
                    { y: 16 },
                    {
                        y: 0,
                        duration: 0.6,
                        stagger: 0.06,
                        ease: 'power3.out',
                        clearProps: 'transform'
                    }
                );

                // 8) Desktop Multi-Layer Parallax on Hero Portrait + Magnetic Buttons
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

                        const onStageMove = (e) => {
                            const rect = portraitStage.getBoundingClientRect();
                            const relX = (e.clientX - rect.left) / rect.width - 0.5;
                            const relY = (e.clientY - rect.top) / rect.height - 0.5;
                            imgX(relX * 14);
                            imgY(relY * 10);
                            c1X?.(relX * -18);
                            c1Y?.(relY * -14);
                            c2X?.(relX * 22);
                            c2Y?.(relY * 16);
                        };

                        const onStageLeave = () => {
                            imgX(0);
                            imgY(0);
                            c1X?.(0);
                            c1Y?.(0);
                            c2X?.(0);
                            c2Y?.(0);
                        };

                        portraitStage.addEventListener('mousemove', onStageMove);
                        portraitStage.addEventListener('mouseleave', onStageLeave);
                    }

                    // Magnetic CTAs
                    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
                        const xTo = window.gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
                        const yTo = window.gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });

                        btn.addEventListener('mousemove', (e) => {
                            const r = btn.getBoundingClientRect();
                            const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
                            const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
                            xTo(dx);
                            yTo(dy);
                        });

                        btn.addEventListener('mouseleave', () => {
                            xTo(0);
                            yTo(0);
                        });
                    });
                }
            }
        );

        window.addEventListener('load', () => {
            if (window.ScrollTrigger) {
                window.ScrollTrigger.refresh();
            }
        });
    }
})();
