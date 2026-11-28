// ==UserScript==
// @name         B站搜索结果标题过滤
// @namespace    local.bilibili.search
// @version      1.4
// @homepageURL  https://github.com/c59z/bilibili-search-filter-keyword
// @updateURL    https://raw.githubusercontent.com/c59z/bilibili-search-filter-keyword/main/bilibili-search-filter.keyword.user.js
// @downloadURL  https://raw.githubusercontent.com/c59z/bilibili-search-filter-keyword/main/bilibili-search-filter.keyword.user.js
// @description  只保留标题含 B 站搜索高亮的视频，剩余卡片自动补位。
// @match        https://search.bilibili.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(() => {
    'use strict';

    const style = document.createElement('style');
    style.textContent = `
        #app .search-layout .video-list.row > div:has(> .bili-video-card .bili-video-card__info--tit):not(:has(.bili-video-card__info--tit .keyword)) {
            display: none !important;
        }
    `;
    document.head.append(style);
})();
