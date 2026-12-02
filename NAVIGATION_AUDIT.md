# AILLEURS 全站导航与信息架构静态审计

日期：2026-12-02。状态：可审查的源代码盘点；浏览器、用户任务、权限与后端行为未验收。

本次交付是对现有项目的审计，不替换已有功能。读取当前 AGENTS、用户新增的全站信息架构/音乐分类/Editorial Design 要求，以及现有 README、INFORMATION_ARCHITECTURE 和活跃源码。源目录中 4 个主要 HTML 入口与 1 个 QA fixture、15 个 route screen、Today 的 6 个房间状态、Library 的 5 个视图分别统计。80 个节点包含弹层、局部状态和内部工具，**不代表 80 个独立页面**。

## 验证边界

- 本轮没有打开浏览器、启动服务器、点击 UI、登录账户或改数据库。Library 封面行为已按 root 的本轮补丁更新为已实现源码，不能继续列为当前未修复。源代码证明路由、表单定义和主要事件方向；不证明可见性、可点击性、实际返回恢复、移动端效果或授权正确。
- 点击成本均为 `static_estimate`，`actual_measured` 全部为 `null`。导航激活与输入、滚动、等待、登录、作品候选确认分别处理；条件不固定的流程不给虚假的固定总数。
- 当前 index 加载 community-v2.js；community.js、chart-presets.js 不在活动 script 列表。旧 Hero/how/footer 被当前 CSS 隐藏；Listen dialog 存在定义，但未找到当前 showModal 打开路径。它们是兼容审查对象，不是假定新增页面。
- config.js 与 vendor/supabase.js 来源位于 public/，build.mjs 将 public/ 复制至输出根；不能因为它们不在源根就报告缺失。dist、repo-publish、其他发布快照和 node_modules 不计源页面。
- 所有结构调整均为提案，未实现、不删除旧路由、不宣称用户任务优于现状。YouTube 的独立 API、版本匹配、保存和播放验收继续由主线记录。

## 当前结构与关系

```text
index.html
  ├─ Today / welcome → 六个领域房间（局部状态）
  │    ├─ 纸质日历、Edition/Scenes、编辑策展作品详情
  │    ├─ 成员分享 → 音乐/图文详情与讨论
  │    └─ News → 文章 / 来源 / 投稿建议
  ├─ Library / explore → Selected songs / Likes / Following / Your shares / All shares
  │    └─ 搜索、领域/单曲/专辑筛选、排列、播放、详情
  ├─ Lobby → Music hub / Film / Art / Books / Daily Life；News 回 Today/News
  ├─ Music hub → 分类语言榜 / Top与All / 小组 / 播放列表 / 创建分类
  ├─ Group → 私密音乐 / 讨论 / 群图像 / 播放列表
  ├─ Forum / 通用领域列表 → 图文发表与讨论
  └─ 顶栏 → 账户、偏好、通知、教程；Preferences → Atelier
atelier.html → work-view.html 参数化原型（尚非公共发布系统）
admin.html → 登录 → 策展台 / 管理台 / 编辑（内部权限边界待独立测试）
qa/music-share-fixture.html（内部测试）
```

query URL 由 community-v2 的 routeScreen/updateRoute 定义；hash `#song-{id}` 与 `#post-{id}` 主要完成列表定位，不应自动等同“打开详情”。Today activeRoom 和 Library libraryView 主要是局部变量；Edition/Scenes 使用本机偏好；这些维度未形成同等稳定的 URL 状态。播放 dock、通知和分享候选属于伴随任务，不应分别创建顶级页面。

## 优先检查与设计选择

### P0 · 音乐封面点击差异：本轮源码已修复，真实点击待验收

修复前问题：Today 封面开讨论；Library 音乐封面启动播放。当前 root 已将 Library 封面/标题统一开讨论，并增加明确的 30s 与 YouTube 按钮。

当前状态：`observed_pre_patch` / `implemented_source_only`。已复读 collectionItem 的 `cover.addEventListener('click',discuss)` 与独立媒体操作源码；尚未进行真实 UI、移动端与键盘验收。

证据：`src/site-navigation.js:102` 封面开讨论及 `:104` 显式媒体操作。状态：本轮已实现源码修复，真实主站点击未验收。

### P1 · 房间 / Library 标签未进入稳定 URL

现有问题：内部状态无法直接分享；刷新/back 恢复尚未实测。

候选改变：保留旧 query，比较 room/library-view/filter URL 状态并做刷新和返回测试。

证据：`src/site-navigation.js:107`，锚点 `function openLibrary`。状态：静态风险，尚未 UI 复核。

### P0 · 通用列表 Top handler 固定返回 Forum

现有问题：源码方向与当前领域可能不符；按钮是否可见尚未浏览器复核。

候选改变：逐领域核对可见性，再以当前类别定义返回目标。

证据：`src/community-v2.js:283`，锚点 `$v('generic-top')`。状态：静态风险，尚未 UI 复核。

### P1 · Back to rooms 返回 Music hub

现有问题：rooms/Lobby/hub 语义交错。

候选改变：把标签写成真实目的地；测试场景入口与直接入口各自作用。

证据：`src/community-v2.js:361`，锚点 `$v('music-back-lobby')`。状态：静态风险，尚未 UI 复核。

### P1 · 策展详情 / 用户分享详情 / 原型详情并存

现有问题：作品资料与用户表达应关联，不能以重复详情堆叠代替清晰架构。

候选改变：比较 Work 容器+独立 Share/讨论语境；默认作品主题与个人分享主题分离。

证据：`src/editorial-detail.js:4`，锚点 `editorial-detail`。状态：静态风险，尚未 UI 复核。

### P1 · 账户播放、入口视觉、通知设置分散

现有问题：个人设置需要理解多个入口。

候选改变：一个清楚 Settings 入口中的相关分区；无需每项单独页面。

证据：`src/appearance.js:6`，锚点 `appearance-dialog`。状态：静态风险，尚未 UI 复核。

### P1 · 小组与公共音乐表单能力分岔

现有问题：小组有私有音频/封面与公开同步；公共表单有真实版本/视频候选。

候选改变：共用识别和选择能力，保留权限与素材隔离；两条发布流程独立测试。

证据：`src/music-rooms.js:209`，锚点 `addDialog('group-song-dialog'`。状态：静态风险，尚未 UI 复核。

### P1 · Forum route 存在但 Lobby 无显式按钮

现有问题：可达 route 不等于显著可发现。

候选改变：先决定跨领域讨论层还是独立房间，再整合入口；保留旧链接。

证据：`index.html:51`，锚点 `id="taxi-lobby"`。状态：静态风险，尚未 UI 复核。

### P1 · hash 定位列表不等于打开详情

现有问题：外部分享还依赖正确日期/类别和整列加载。

候选改变：建立稳定分享详情链接并保留定位兼容；检查跨设备和失效内容。

证据：`src/community-v2.js:287`，锚点 `#post-`。状态：静态风险，尚未 UI 复核。

### P1 · 本机原型状态不是公开发布验收

现有问题：本机笔记/收藏/主题不能证明数据库和跨用户保存。

候选改变：实验标识清楚；服务器模型、独立主题版本和公开访问另外验收。

证据：`src/work-view.js:4`，锚点 `localStorage`。状态：静态风险，尚未 UI 复核。

### P2 · 残留代码 / 隐藏元素不能计为新页面

现有问题：源码文件数会夸大用户可见页面数。

候选改变：依赖与兼容确认后再清理；不删除有用功能。

证据：`src/community-v2.css:7`，锚点 `.hero,.ritual-bar,.how,footer{display:none}`。状态：静态风险，尚未 UI 复核。

## 比较方案，不预先选择唯一结构

| 方案 | 更适合的任务 | 代价与局限 | 下一步真实比较 |
|---|---|---|---|
| 保留 Today + Library，领域内容在 Today 展开 | 每日发现、找回收藏、快速播放 | 房间及资料库状态需可分享 URL；详情语义需统一 | 同一作品从 Today 与 Likes 进入，记录打开、播放、返回、评论 |
| Work 容器 + Share 讨论语境 | 深入读作品资料、版本、曲目与来源，同时理解个人分享 | 不能把公共作品事实与个人主题/权限混成一条记录；需兼容原详情 | 比较现有编辑弹层、成员弹层和 work-view，检查评论/播放始终可达 |
| 编辑杂志 / 双栏研究空间 | 图片、长研究、跨领域专题 | 移动端不能机械压成超长页；多栏可能打断顺序与焦点 | 用同一电影、专辑、书籍、艺术作品对比 work/editorial/research 三结构 |
| Lobby / Scenes 探索 + 明确直达入口 | 有空间感的主题探索 | 比直接入口多一次激活，但可能有独立文化价值 | 保留纸质日历，比较任务完成与视觉体验，不仅以点击少判优 |

这些方案允许组合。按任务决定常驻、局部披露和稳定详情，不能把每个小功能都拆页，也不能全部塞进一张无尽长页。单曲/专辑、影片/图像、图书版本/阅读来源具有独立内容语义，保持固定操作语言与领域视觉差异。

## 任务成本（源码推导）

| 用户任务 | 当前路径 | 最少导航激活 | 提案 | 比较限制 |
|---|---|---|---|---|
| 打开选曲库 | Today → Library / Selected songs | 1 | Today → Library / Selected songs | 从 Today 起算，仅计导航激活，不含身份/输入/滚动/等待且内容必须存在。 |
| 找回喜欢的音乐 | Today → Library → Likes | 2 | Today → Likes 快捷深链接 | 提案依赖新增且可发现的快捷入口，尚未实现。 |
| 打开电影分享列表 | Today → Lobby → Film | 2 | Today / Film → 全部分享 | 从 Today 起算，仅计导航激活，不含身份/输入/滚动/等待且内容必须存在。 |
| 打开策展作品 | Today → 作品封面 | 1 | Today → Work 容器 | 从 Today 起算，仅计导航激活，不含身份/输入/滚动/等待且内容必须存在。 |
| 播放后查看详情 | Today → Play → dock Details | 2 | Today → Play → 伴随详情 | 从 Today 起算，仅计导航激活，不含身份/输入/滚动/等待且内容必须存在。 |
| 进入已加入小组 | Today → Lobby → Music hub → 小组卡片 | 3 | Library / Following → 小组卡片 | 小组卡片需存在；提案起点不同，不宣称净减少点击。 |
| 完成专辑分享 | 分享音乐 → Album → 作品搜索 → 版本确认 → 视频试听/选择 → 保存 | 条件变化，不定值 | 统一分享 → Album → 版本/视频选择 → 保存 | 输入、候选数量、认证与错误会改变流程，不能给固定点击数。 |
| 比较信息组织 | Preferences → Atelier → 比较轴/结构参数 | 条件变化，不定值 | Atelier → 结构比较 | 参数与初始状态不同，未做真实浏览器计数。 |

## 逐项节点盘点

完整字段、导航边和源码锚点见 `public/navigation-audit.json`。下表保留每个节点的任务、入口与提案；“整合”只改变组织方式，不等于删除能力。

| 节点 | 类型 / 父节点 | 任务 / 现有内容 | 入口 | 提案 | 源码 |
|---|---|---|---|---|---|
| page-index · 主站 | page / None | 主站；Today、Library、Lobby、详情、播放、分享 | 直接 URL | retain | index.html:1 |
| page-atelier · Atelier 实验比较 | page / None | Atelier 实验比较；主题比较、结构比较、文献入口、新作品检索、版式研究、任务记录、导航审计、分类研究 | 直接 URL；Preferences → Atelier | internal | atelier.html:1 |
| page-work-view · 作品原型渲染 | page / None | 作品原型渲染；三种结构、五主题、媒体/阅读、本机表达 | 直接 URL | internal | work-view.html:1 |
| page-admin · 编辑管理 | internal / None | 编辑管理；登录、策展台、内容管理 | 直接 URL | internal | admin.html:1 |
| page-qa · 音乐分享测试 fixture | internal / None | 音乐分享测试 fixture；隔离测试 | 直接 URL | internal | qa/music-share-fixture.html:1 |
| route-welcome · Today | route / page-index | Today；纸质日历、房间、当日策展、成员分享 | routeScreen(URLSearchParams)；页面内事件，见 edges | retain | src/community-v2.js:21 |
| route-following · Following 旧入口 | route / page-index | Following 旧入口；兼容并转入 Library/Following | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-explore · Library | route / page-index | Library；Selected songs、Likes、Following、Your shares、All shares | routeScreen(URLSearchParams)；页面内事件，见 edges | retain | src/community-v2.js:21 |
| route-lobby · Lobby | route / page-index | Lobby；六个空间入口、Your entrance | routeScreen(URLSearchParams)；页面内事件，见 edges | retain | src/community-v2.js:21 |
| route-music-hub · Music hub | route / page-index | Music hub；分类/语言榜、关注榜、小组、播放列表、创建分类 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-playlists · Playlists | route / page-index | Playlists；公共/小组列表、曲目、创建/编辑/名称整理 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-music · 音乐 Top 榜 | route / page-index | 音乐 Top 榜；排名、全部音乐、分享 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-music-all · 全部音乐 | route / page-index | 全部音乐；日期、单曲/专辑、播放、讨论、点赞、编辑 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-group · 私密音乐小组 | route / page-index | 私密音乐小组；成员音乐、榜单、讨论、播放列表、视觉建议、邀请码 | routeScreen(URLSearchParams)；页面内事件，见 edges | retain | src/community-v2.js:21 |
| route-forum · Forum 排行 | route / page-index | Forum 排行；排行、全部帖子、发帖 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-forum-all · Forum 全部分享 | route / page-index | Forum 全部分享；日期、图文、发帖、讨论 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-daily-all · Daily Life 全部分享 | route / page-index | Daily Life 全部分享；日期、图文、发帖、讨论 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-film-all · Film 全部分享 | route / page-index | Film 全部分享；日期、图文、发帖、讨论 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-art-all · Art 全部分享 | route / page-index | Art 全部分享；日期、图文、发帖、讨论 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| route-books-all · Books 全部分享 | route / page-index | Books 全部分享；日期、图文、发帖、讨论 | routeScreen(URLSearchParams)；页面内事件，见 edges | integrate | src/community-v2.js:21 |
| today-music · Today / Music | state / route-welcome | Today / Music；主题发现、编辑内容、成员分享 | Today 房间按钮；横向手势 | retain | src/site-navigation.js:13 |
| today-film · Today / Film | state / route-welcome | Today / Film；主题发现、编辑内容、成员分享 | Today 房间按钮；横向手势 | retain | src/site-navigation.js:14 |
| today-art · Today / Art | state / route-welcome | Today / Art；主题发现、编辑内容、成员分享 | Today 房间按钮；横向手势 | retain | src/site-navigation.js:15 |
| today-books · Today / Books | state / route-welcome | Today / Books；主题发现、编辑内容、成员分享 | Today 房间按钮；横向手势 | retain | src/site-navigation.js:16 |
| today-daily · Today / Daily Life | state / route-welcome | Today / Daily Life；主题发现、编辑内容、成员分享 | Today 房间按钮；横向手势 | retain | src/site-navigation.js:17 |
| today-news · Today / News | state / route-welcome | Today / News；新闻搜索/分类、文化文章、外部来源、建议投稿、讨论 | Today 房间按钮；横向手势；Lobby / News | retain | src/site-navigation.js:18 |
| library-selection · Library / Selected songs | state / route-explore | Library / Selected songs；选曲库 | Library 标签 | retain | src/site-navigation.js:106 |
| library-likes · Library / Likes | state / route-explore | Library / Likes；搜索、类别筛选、列表/网格、播放 | Library 标签 | retain | src/site-navigation.js:106 |
| library-following · Library / Following | state / route-explore | Library / Following；关注榜单、小组、人物、启发式推荐、最新分享 | Library 标签 | retain | src/site-navigation.js:106 |
| library-mine · Library / Your shares | state / route-explore | Library / Your shares；搜索、类别筛选、列表/网格、播放 | Library 标签 | retain | src/site-navigation.js:106 |
| library-all · Library / All shares | state / route-explore | Library / All shares；搜索、类别筛选、列表/网格、播放 | Library 标签 | retain | src/site-navigation.js:106 |
| dialog-auth-dialog · 登录 / 注册 | dialog / page-index | 登录 / 注册；登录、注册、昵称 | 相应页面按钮 | panel | index.html:84 |
| dialog-profile-dialog · Account & playback | dialog / page-index | Account & playback；本人资料、默认平台、登出 | 相应页面按钮 | panel | index.html:85 |
| dialog-upload-dialog · 分享单曲 / 专辑 | dialog / page-index | 分享单曲 / 专辑；录音搜索、版本确认、Song/Album、YouTube 候选/试听、封面/图片、笔记、分类/语种、发布 | 相应页面按钮 | panel | index.html:86 |
| dialog-generic-post-dialog · 文化图文分享 | dialog / page-index | 文化图文分享；标题、文字、图片、来源 | 相应页面按钮 | panel | index.html:87 |
| dialog-generic-discussion-dialog · 文化图文讨论 | dialog / page-index | 文化图文讨论；分享正文、点赞、评论、图片、回复 | 相应页面按钮 | panel | index.html:88 |
| dialog-feedback-dialog · 反馈 | dialog / page-index | 反馈；反馈文字 | 相应页面按钮 | panel | index.html:89 |
| dialog-music-discussion-dialog · 成员音乐详情 / 讨论 | dialog / page-index | 成员音乐详情 / 讨论；单曲/专辑语境、播放、点赞、评论、图片、回复、作者/编辑 | 相应页面按钮 | integrate | index.html:90 |
| dialog-author · 编辑本人分享 / 回复 | dialog / page-index | 编辑本人分享 / 回复；本人内容编辑、图片/来源、音乐版本字段 | 对应页面操作；具体 handler 见源文件 | panel | src/author-tools.js:3 |
| dialog-appearance · Your entrance | dialog / page-index | Your entrance；入口背景、图片、菜单布局、通知偏好 | 对应页面操作；具体 handler 见源文件 | panel | src/appearance.js:6 |
| dialog-category · 创建音乐分类 | dialog / page-index | 创建音乐分类；名称、说明 | 对应页面操作；具体 handler 见源文件 | panel | src/categories.js:3 |
| dialog-guide · 使用教程 | dialog / page-index | 使用教程；中英文说明 | 对应页面操作；具体 handler 见源文件 | panel | src/site-guide.js:3 |
| dialog-playlist · 播放列表创建 / 编辑 | dialog / page-index | 播放列表创建 / 编辑；标题、说明、封面、名称整理、来源 | 对应页面操作；具体 handler 见源文件 | panel | src/playlists.js:8 |
| dialog-member · 成员资料 | dialog / page-index | 成员资料；关注、成员音乐、其他分享、粉丝 | 对应页面操作；具体 handler 见源文件 | panel | src/social.js:3 |
| dialog-editorial · 编辑策展作品详情 | dialog / page-index | 编辑策展作品详情；介绍、曲目、媒体、图像、来源、相关阅读、点赞/讨论 | 对应页面操作；具体 handler 见源文件 | integrate | src/editorial-detail.js:4 |
| dialog-news · 文化文章详情 | dialog / page-index | 文化文章详情；文章或摘要、图片、来源、讨论 | 对应页面操作；具体 handler 见源文件 | panel | src/news.js:94 |
| dialog-news-suggest · 推荐文化资讯 | dialog / page-index | 推荐文化资讯；URL、类别、备注、人工审核反馈 | 对应页面操作；具体 handler 见源文件 | panel | src/news.js:198 |
| dialog-group-create-dialog · 创建私密小组 | dialog / route-music-hub | 创建私密小组；名称、密码 | 小组相应按钮 | panel | src/music-rooms.js:207 |
| dialog-group-join-dialog · 加入私密小组 | dialog / route-music-hub | 加入私密小组；邀请码、密码 | 小组相应按钮 | panel | src/music-rooms.js:208 |
| dialog-group-song-dialog · 小组音乐分享 | dialog / route-group | 小组音乐分享；歌曲、艺人、笔记、分类、音频、链接、封面、可选公共同步 | 小组相应按钮 | panel | src/music-rooms.js:209 |
| dialog-group-discussion-dialog · 小组音乐讨论 | dialog / route-group | 小组音乐讨论；歌曲、点赞/反应、评论/回复 | 小组相应按钮 | panel | src/music-rooms.js:210 |
| dialog-group-art-dialog · 小组视觉建议 | dialog / route-group | 小组视觉建议；成员上传、位置选择、创建者选用 | 小组相应按钮 | panel | src/music-rooms.js:211 |
| panel-player · 持续播放 dock | panel / page-index | 持续播放 dock；当前曲目、上/下一首、连续队列、详情、原平台、关闭 | 父页面/面板内相应操作 | retain | src/listen.js:9 |
| panel-notifications · 通知 | panel / page-index | 通知；通知列表、事件定位、回复焦点、设置 | 父页面/面板内相应操作 | panel | src/notifications.js:8 |
| panel-preferences · Preferences | panel / page-index | Preferences；语言、账户播放、教程、Atelier | 父页面/面板内相应操作 | panel | index.html:33 |
| panel-calendar · 纸质日历 | panel / route-welcome | 纸质日历；日期/月切换、日预览、关注榜单、反馈 | 父页面/面板内相应操作 | retain | index.html:50 |
| panel-layout · Edition / Scenes | state / route-welcome | Edition / Scenes；编辑布局、场景布局、本机偏好 | 父页面/面板内相应操作 | retain | src/site-navigation.js:63 |
| panel-library-filters · Library 搜索 / 筛选 / 排列 | state / route-explore | Library 搜索 / 筛选 / 排列；搜索、领域/单曲/专辑筛选、网格/列表、播放可用曲目、Playlists | 父页面/面板内相应操作 | panel | src/site-navigation.js:106 |
| panel-playlist-detail · 播放列表详情 | state / route-playlists | 播放列表详情；曲目、复制名称、来源、所有者编辑、返回 | 父页面/面板内相应操作 | retain | src/playlists.js:54 |
| panel-group-options · 小组时间范围与全列表 | state / route-group | 小组时间范围与全列表；Today/All time、日期、列表展开 | 父页面/面板内相应操作 | panel | src/music-rooms.js:289 |
| panel-image · 编辑作品图像放大 | panel / dialog-editorial | 编辑作品图像放大；大图、关闭、Escape | 父页面/面板内相应操作 | retain | src/editorial-detail.js:127 |
| panel-composer-options · 录音 / 视频 / 素材选择 | panel / dialog-upload-dialog | 录音 / 视频 / 素材选择；录音候选、版本、视频试听/确认、素材、错误可见 | 父页面/面板内相应操作 | panel | src/music-composer.js:16 |
| panel-local-work · 作品原型本机表达 | panel / page-work-view | 作品原型本机表达；本机收藏、笔记、外观、图像、关闭动效 | 父页面/面板内相应操作 | internal | src/work-view.js:4 |
| anchor-song · 歌曲定位链接 | anchor / route-music-all | 歌曲定位链接；加载日期/类别、定位列表行；不等于自动打开详情 | 复制分享链接；成员资料链接 | integrate | src/main.js:348 |
| anchor-post · 图文定位链接 | anchor / route-forum-all | 图文定位链接；加载日期/类别、定位列表行；不等于自动打开详情 | 复制分享链接；成员资料链接 | integrate | src/community-v2.js:287 |
| admin-auth · 管理登录 | internal / page-admin | 管理登录；管理页相应表单；客户端结构不证明授权安全 | 直接管理页 → 登录/角色状态 | internal | admin.html:5 |
| admin-curator · 策展台 | internal / page-admin | 策展台；管理页相应表单；客户端结构不证明授权安全 | 直接管理页 → 登录/角色状态 | internal | admin.html:6 |
| admin-desk · 内容管理台 | internal / page-admin | 内容管理台；管理页相应表单；客户端结构不证明授权安全 | 直接管理页 → 登录/角色状态 | internal | admin.html:7 |
| admin-edit · 管理编辑 | internal / page-admin | 管理编辑；管理页相应表单；客户端结构不证明授权安全 | 直接管理页 → 登录/角色状态 | internal | admin.html:8 |
| atelier-compare · 作品主题 / 结构比较 | internal / page-atelier | 作品主题 / 结构比较； | Atelier 内区域 | internal | atelier.html:7 |
| atelier-reading · Reading table | internal / page-atelier | Reading table； | Atelier 内区域 | internal | atelier.html:8 |
| atelier-discover · 新作品策展实验 | internal / page-atelier | 新作品策展实验； | Atelier 内区域 | internal | atelier.html:9 |
| atelier-editorial · Editorial Design / Magazine Layout | internal / page-atelier | Editorial Design / Magazine Layout； | Atelier 内区域 | internal | atelier.html:11 |
| atelier-tasks · 本机任务记录 | internal / page-atelier | 本机任务记录； | Atelier 内区域 | internal | atelier.html:16 |
| atelier-navigation · 导航审计 | internal / page-atelier | 导航审计； | Atelier 内区域 | internal | atelier.html:18 |
| atelier-taxonomy · 分类研究 | internal / page-atelier | 分类研究； | Atelier 内区域 | internal | atelier.html:19 |
| residue-listen · 旧 Listen dialog | residue / page-index | 旧 Listen dialog； | 定义存在；未证明当前可打开 | compatibility_review | src/listen.js:4 |
| residue-hidden · 隐藏旧 Hero / how / footer | residue / page-index | 隐藏旧 Hero / how / footer； | 定义存在；未证明当前可打开 | compatibility_review | src/community-v2.css:7 |
| residue-community · 未加载 community.js | residue / page-index | 未加载 community.js； | 定义存在；未证明当前可打开 | compatibility_review | src/community.js:1 |
| residue-chart-presets · 未加载 chart-presets.js | residue / page-index | 未加载 chart-presets.js； | 定义存在；未证明当前可打开 | compatibility_review | src/chart-presets.js:1 |

## 回归与验收次序

1. 同类封面与标题：Today、Library、榜单、成员资料各走一次开详情/播放；先确认实际可见行为。
2. 所有稳定 URL 与局部状态：直接进入、刷新、浏览器前进/后退、跨设备；保留原 `?day/#song`、`?space/#post` 兼容。
3. 各领域通用列表 Top/Back：检查源代码指向 Forum 的 handler 是否在对应视图显示并造成跨域返回。
4. 音乐发布：公共单曲、公共专辑、私密小组分别验证候选版本、YouTube、试听/保存、刷新、跨用户公开访问及私有素材隔离。
5. 持续播放与讨论：关闭/打开详情、切换领域、进入 Library、连续播放时，曲目与评论上下文保持一致。
6. 键盘/焦点、减少动效、390px 移动端与大屏 Scenes 日历点击尺寸、图片裁切和真实加载性能。
7. 内部管理与研究：Atelier 本机实验明确标识，Admin 角色权限独立验证；公众页面不能把本机保存当公共发表。

## 本地检查结果

执行：`python3 scripts/check-navigation-audit.py`，标准库 Python 3，无额外依赖。

结果：PASS。80 节点、15 个实际路由 screen、67 条关系、7 个 index 静态 dialog、160 处源锚点经过文件与行号检查；5 个源 HTML 全覆盖、活动 script 与 public 复制路径一致；6 个房间及5个 Library 视图覆盖。所有实际 UI 测试数量为0。

检查脚本独立从 community-v2 提取 screens map，从 index 解析 dialog/script，从源根及 qa 枚举 HTML，因此新增页面/路由、加载历史模块、漏记静态弹层或源码证据行漂移会失败。它验证审计完整性和诚实标记，不验证产品可用性。

未完成：真实浏览器/用户任务比较、动态 DOM可见性与按权限呈现、全部底层控件的运行路径、响应式和无障碍验证、数据库/媒体/跨用户验收。以上不因这份静态盘点而改为完成。

本轮同步：Atelier 新增的 Editorial Design、任务记录、导航审计、分类研究四个区域均已记录为原 atelier.html 内部节点；没有增加物理 HTML 页面。
