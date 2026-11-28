# B站搜索结果标题过滤

在哔哩哔哩搜索视频时，脚本会隐藏标题中缺少搜索词的卡片，后面的视频会自动补位。

## 安装

安装篡改猴（Tampermonkey）后，点击[安装脚本](https://raw.githubusercontent.com/c59z/bilibili-search-filter-keyword/main/bilibili-search-filter.keyword.user.js)，在弹出的页面确认安装。已经安装 1.1 版的用户也需要通过这个链接更新一次，以获得后续自动更新。

## 使用

打开 B 站搜索页，照常搜索即可。例如，搜索 nyamura 会保留标题含有 nyamura 或 NYAMURA 的视频。用空格分隔多个词时，标题需要包含全部词，顺序不限。翻页或加载新结果时，脚本会重新过滤。
