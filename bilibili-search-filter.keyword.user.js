// ==UserScript==
// @name         B站搜索结果标题过滤
// @namespace    local.bilibili.search
// @version      1.2
// @homepageURL  https://github.com/c59z/bilibili-search-filter-keyword
// @updateURL    https://raw.githubusercontent.com/c59z/bilibili-search-filter-keyword/main/bilibili-search-filter.keyword.user.js
// @downloadURL  https://raw.githubusercontent.com/c59z/bilibili-search-filter-keyword/main/bilibili-search-filter.keyword.user.js
// @description  隐藏标题不含搜索词的视频，剩余卡片自动补位。
// @match        https://search.bilibili.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(() => {
    'use strict';

    const marker = 'data-tm-search-mismatch';
    const style = document.createElement('style');
    style.textContent = `.video-list > *[${marker}] { display: none !important; }`;
    document.head.append(style);

    const normalize = text => text.normalize('NFKC').toLowerCase();
    function filterResults() {
        const query = new URLSearchParams(location.search).get('keyword') || '';
        const terms = normalize(query).split(/\s+/).filter(Boolean);
        for (const item of document.querySelectorAll('.video-list > *')) {
            const heading = item.querySelector('.bili-video-card__info--tit');
            const title = normalize(heading?.title || heading?.textContent || '').trim();
            item.toggleAttribute(marker, Boolean(title) && !terms.every(term => title.includes(term)));
        }
    }

    let pending = false;
    function schedule() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            filterResults();
        });
    }

    new MutationObserver(schedule).observe(document.body, {
        childList: true, subtree: true, characterData: true,
        attributes: true, attributeFilter: ['title']
    });
    window.addEventListener('popstate', schedule);
    filterResults();
})();