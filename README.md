# B站搜索结果标题过滤

在哔哩哔哩搜索视频时，脚本会隐藏标题里没有搜索高亮（红字）的卡片，后面的视频会自动补位。

## 安装

安装篡改猴（Tampermonkey）后，点击[安装脚本](https://raw.githubusercontent.com/c59z/bilibili-search-filter-keyword/main/bilibili-search-filter.keyword.user.js)，在弹出的页面确认安装。已经安装 1.1 版的用户也需要通过这个链接更新一次，以获得后续自动更新。

## 使用

打开 B 站搜索页，照常搜索即可。只要 B 站把视频标题中的一部分标红，脚本就会保留这张卡片，即使只命中了部分搜索词。翻页和加载新结果时也会自动生效。
