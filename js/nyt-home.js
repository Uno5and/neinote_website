(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LANG_STORAGE_KEY = 'neinote-lang';

  /* 默认英文；若已手动设置过语言则遵循记录，否则检测是否位于中国大陆（语言/时区） */
  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}

    var navLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    var tz = '';
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch (e) {}

    var isMainlandTz = tz === 'Asia/Shanghai' || tz === 'Asia/Urumqi' || tz === 'Asia/Chongqing' || tz === 'Asia/Harbin';
    var isZhCn = navLang === 'zh-cn' || navLang === 'zh-hans' || navLang === 'zh-hans-cn';
    return (isZhCn || (isMainlandTz && navLang.indexOf('zh') === 0)) ? 'zh' : 'en';
  }

  var currentLang = detectInitialLang();

  /* ---------- 1. 中英文界面词典 ---------- */
  var UI_TEXT = {
    zh: {
      pageTitle: 'Twiggo · Neinote — 让所有的细枝末节，汇聚成生活本身',
      navFeatures: '特性',
      navStory: '故事',
      navDevStory: '开发故事',
      navDevHistory: '开发历程',
      navCredits: '致谢',
      navChangelog: '更新日志',
      navSupporter: '支持者',
      navPricing: '定价',
      navLegacy: '旧版官网',
      navDownload: '下载',
      langLabel: '中文',
      heroKicker: '本地优先 · 树状大纲 · 核心永久免费',
      heroSlogan: '让所有的细枝末节，汇聚成生活本身。',
      heroDownloadAlpha: '下载 Twiggo（Beta）',
      heroDownloadStable: '下载 Twiggo',
      heroTryBtn: 'Neinote（开发中）',
      linkWhy: 'Why Twiggo?',
      linkCompare: 'Twiggo 与 Neinote',
      linkRuntime: '运行与升级说明',
      windowTitle: '枝络 · 实机演示',
      footerDesc: '本地优先的悬浮抽屉与树状大纲笔记，核心功能永久免费。',
      colProduct: '产品',
      colService: '服务与定价',
      colCompany: '开发轨迹',
      colCommunity: '口碑传播',
      dirFeatures: '功能特性',
      dirDownload: '立即下载 (Windows)',
      dirRuntime: '运行与升级说明',
      dirCoreFree: '核心功能永久免费',
      dirSupporter: '早期支持者 (€9.9)',
      dirPayment: '支付与退款说明',
      dirContact: '联系支持',
      dirFeedback: '问题反馈 (GitHub)',
      dirPrivacy: '隐私政策',
      dirTerms: '服务条款',
      dirStory: '开发故事',
      dirThanks: '致谢名单',
      dirLegacy: '返回旧版官网',
      dirShareX: '分享到 X (Twitter)',
      dirShareFb: '分享到 Facebook',
      dirShareMastodon: '分享到 Mastodon',
      dirAltTo: 'AlternativeTo 审核中（即将上线）',
      copyright: '© 2026 Neinote · Twiggo',
      footerTagline: '本地优先 · 树状大纲 · 核心永久免费'
    },
    en: {
      pageTitle: 'Twiggo · Neinote — Gathering every little detail into life itself',
      navFeatures: 'Features',
      navStory: 'Story',
      navDevStory: 'Dev Story',
      navDevHistory: 'Dev Timeline',
      navCredits: 'Credits',
      navChangelog: 'Changelog',
      navSupporter: 'Supporter',
      navPricing: 'Pricing',
      navLegacy: 'Legacy Site',
      navDownload: 'Download',
      langLabel: 'English',
      heroKicker: 'LOCAL-FIRST OUTLINER · CORE FREE',
      heroSlogan: 'Gathering every little detail into life itself.',
      heroDownloadAlpha: 'Download Twiggo (Beta)',
      heroDownloadStable: 'Download Twiggo',
      heroTryBtn: 'Neinote (In Dev)',
      linkWhy: 'Why Twiggo?',
      linkCompare: 'Twiggo & Neinote',
      linkRuntime: 'Setup Guide',
      windowTitle: 'twiggo-display.mp4',
      footerDesc: 'Local-first floating drawer & infinite tree outliner. Core features free forever.',
      colProduct: 'PRODUCT',
      colService: 'SERVICE',
      colCompany: 'COMPANY',
      colCommunity: 'COMMUNITY',
      dirFeatures: 'Features',
      dirDownload: 'Download (Windows)',
      dirRuntime: 'System & Upgrade Guide',
      dirCoreFree: 'Free Forever Core',
      dirSupporter: 'Early Supporter (€9.9)',
      dirPayment: 'Payment & Refunds',
      dirContact: 'Contact Support',
      dirFeedback: 'Report a Bug (GitHub)',
      dirPrivacy: 'Privacy Policy',
      dirTerms: 'Terms of Service',
      dirStory: 'Dev Story',
      dirThanks: 'Credits & Thanks',
      dirLegacy: 'Legacy Site',
      dirShareX: 'Share on X (Twitter)',
      dirShareFb: 'Share on Facebook',
      dirShareMastodon: 'Share on Mastodon',
      dirAltTo: 'Like us on AlternativeTo (Pending)',
      copyright: '© 2026 Neinote · Twiggo',
      footerTagline: 'Local-first · Tree Outliner · Free Forever Core'
    }
  };

  /* ---------- 2. 双语抽屉内容字典 ---------- */
  var PANELS = {
    zh: {
      features: {
        eyebrow: 'FEATURES · 枝络核心特性',
        title: '三态悬浮窗口与无限大纲树，一站式桌面记录',
        html:
          '<p class="nyt-dialog-lead">Twiggo（枝络）将桌面端贴边悬浮抽屉、悬浮球与便签模式和无限层级树状大纲结合，无需切换窗口，鼠标轻滑即出、移出即隐。</p>' +
          '<h3>大纲与桌面采集</h3>' +
          '<ul>' +
          '<li><strong>大纲树编辑器</strong>：贴边大纲、标签树、<code>@</code> 双链引用、文档/块属性、元素模板与全局搜索。</li>' +
          '<li><strong>三态窗口与托盘</strong>：支持贴边抽屉、悬浮球与便签模式自由切换，安静贴边不打扰。</li>' +
          '<li><strong>剪贴板捕获流</strong>：自动捕获文本与图片并支持历史检索，碎片随手归档。</li>' +
          '<li><strong>原生截图贴图</strong>：全屏框选截图，支持直接插入大纲或桌面置顶贴图。</li>' +
          '<li><strong>浏览器剪藏桥</strong>：本地接收浏览器划词，直接插入大纲树节点。</li>' +
          '<li><strong>灵犀语音转写</strong>：支持 WASAPI 录音与本地/云端语音转文字。</li>' +
          '<li><strong>心流番茄钟</strong>：25/5 专注倒计时与节点联动提醒。</li>' +
          '</ul>' +
          '<h3>本地底座、同步与 AI 扩展</h3>' +
          '<ul>' +
          '<li><strong>SQLite 本地库</strong>：增量落盘、自动备份与 ZIP 导出，数据 100% 归你。</li>' +
          '<li><strong>多格式导入</strong>：支持拖放导入 <code>md</code> / <code>txt</code> / <code>boo</code> 目录。</li>' +
          '<li><strong>云同步引擎</strong>：支持 WebDAV 与云端增量同步，多端衔接更轻松。</li>' +
          '<li><strong>AI 伴读与生成</strong>：内置伴读对话、<code>/ai</code> 树生成与自定义模型配置。</li>' +
          '<li><strong>本地 MCP Server</strong>：纯 Go 本地接口，方便外部 AI 工具安全读写你的笔记库。</li>' +
          '<li><strong>六色主题与双语</strong>：内置六色主题、多套皮肤与中英本地化切换。</li>' +
          '</ul>' +
          '<h3>规划中</h3>' +
          '<ul>' +
          '<li><strong>PDF 精读窗</strong>：按需阅读本地 PDF，并将摘录直接存为大纲枝桠。</li>' +
          '</ul>' +
          '<h3>真实界面切片</h3>' +
          '<div class="nyt-shots-grid">' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-filter.jpg" alt="多维状态矩阵筛选" loading="lazy"><figcaption>多维状态矩阵：按待办进度与星标瞬时过滤</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-mention.jpg" alt="双链与日报引用" loading="lazy"><figcaption>双链与日报引用：键入 @ 关联历史节点</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-seal.jpg" alt="印章与专属署名" loading="lazy"><figcaption>印章与专属署名：极具仪式感的文档导出</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-theme.jpg" alt="深色模式与复古主题" loading="lazy"><figcaption>深色模式与点状纸张质感</figcaption></figure>' +
          '</div>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="compare">了解 Twiggo 与 Neinote（累牍空间）→</button></li>' +
          '<li><button type="button" data-panel="runtime">Windows 运行与升级说明 →</button></li>' +
          '<li><button type="button" data-panel="pricing">查看定价与免费承诺 →</button></li>' +
          '</ul>'
      },
      why: {
        eyebrow: 'WHY TWIGGO · 设计哲学与加强版特性',
        title: '为什么我们需要一个「像影子一样」的笔记抽屉？',
        html:
          '<p class="nyt-dialog-lead">多数笔记软件要求你「先打开软件、选好文件夹、再开始写」；而 Twiggo 反过来——它就安静地贴在屏幕边缘，鼠标滑入即记，移出即隐。</p>' +
          '<h3>它解决了哪三个痛点？</h3>' +
          '<ul>' +
          '<li><strong>零切换成本</strong>：写代码、看论文或开会时灵感闪现，不用切窗口、不用找图标，贴边呼出即刻记录。</li>' +
          '<li><strong>大纲天然生长</strong>：用无限层级的树状节点代替僵硬的文件夹，配合 <code>@</code> 双链与状态矩阵，零散碎片也能长成知识网络。</li>' +
          '<li><strong>数据 100% 归你</strong>：纯本地离线运行，无账号门槛、不上传云端，自带专属植物印章与 Markdown 自由导出。</li>' +
          '</ul>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="features">查看界面切片与运行说明 →</button></li>' +
          '<li><button type="button" data-panel="compare">了解 Twiggo 与 Neinote 关系 →</button></li>' +
          '</ul>'
      },
      compare: {
        eyebrow: 'PRODUCT SUITE · TWIGGO & NEINOTE',
        title: 'Twiggo（独立模块）与 Neinote（累牍空间）',
        html:
          '<p class="nyt-dialog-lead">旧版 Alpha 技术栈已停止维护。现在统一使用全新技术栈：<strong>Twiggo（枝络）</strong>可单独下载使用；完整版 <strong>Neinote（累牍空间）</strong>正在开发中，敬请期待。</p>' +
          '<table class="nyt-compare-table">' +
          '<thead><tr><th>维度</th><th>Twiggo 独立版（当前可下载）</th><th>Neinote 累牍空间（开发中）</th></tr></thead>' +
          '<tbody>' +
          '<tr><td><strong>产品定位</strong></td><td>贴边抽屉、悬浮球与便签三态窗口 + 树状大纲核心</td><td>完整多视图知识工作台（包含 Twiggo）</td></tr>' +
          '<tr><td><strong>主要能力</strong></td><td>大纲树、剪贴板流、原生截图贴图、番茄钟、浏览器剪藏桥、灵犀语音转写</td><td>主页卡片总览、大纲舞台与标签页、TreeSheet 树表画布、聚焦舞台与小地图、标签活聚类、Markup 舞台、幻灯片放映、日历时间轴</td></tr>' +
          '<tr><td><strong>共用底座</strong></td><td>SQLite 本地库、统一节点卡片库、WebDAV 同步、AI 伴读与 <code>/ai</code> 树生成、本地 MCP Server</td><td>与 Twiggo 共享同一套数据底座与大纲核</td></tr>' +
          '<tr><td><strong>核心授权</strong></td><td>核心功能永久免费</td><td>核心功能同样永久免费</td></tr>' +
          '</tbody>' +
          '</table>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="features">查看 Twiggo 完整功能清单 →</button></li>' +
          '<li><button type="button" data-panel="runtime">查看运行与升级说明 →</button></li>' +
          '</ul>'
      },
      pricing: {
        eyebrow: 'SERVICE · 永久免费与一次买断',
        title: '核心功能永久免费，早期支持者扩展包一次买断',
        html:
          '<p class="nyt-dialog-lead">所有大纲记录、悬浮抽屉与本地导出等核心功能永久免费，不设使用限制，无账号门槛、无订阅套路。</p>' +
          '<div class="nyt-pricing-box">' +
          '<div><strong>早期支持者扩展包（Early Supporter） · <span class="nyt-price-red">€9.9</span></strong><span>一次性买断 · 支持 3 台设备 · 14 天无理由退款</span></div>' +
          '<a href="https://www.creem.io/payment/prod_VxpSzIiS2k61pxLgti8j1" data-creem-checkout data-creem-theme="light" class="creem-btn" style="display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:12px;border:2px solid #151617;background:#FFBE98;color:#151617;box-shadow:0 3px 0 0 #151617;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:700;line-height:1;cursor:pointer;text-decoration:none"><svg width="15" height="15" viewBox="0 0 121 121" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M22.1102 11C24.1187 11 25.9669 12.0982 26.9281 13.8619L51.2059 58.4106C52.5699 60.9134 55.7048 61.8368 58.2077 60.473C60.7108 59.109 61.6342 55.9742 60.2701 53.4712L41.5466 19.113C39.554 15.4566 42.2004 11 46.3645 11H103.806C107.885 11 110.539 15.2933 108.715 18.9416L65.0579 106.254C63.0356 110.298 57.2654 110.298 55.2431 106.254L11.5863 18.9416C9.76212 15.2933 12.4156 11 16.4946 11H22.1102Z" fill="#151617"/></svg><span>Buy with Creem · €9.9</span></a>' +
          '</div>' +
          '<h3>扩展包包含内容</h3>' +
          '<ul>' +
          '<li><strong>主题包</strong>：在内置 6 套极简主题之外，额外解锁「中国山水」「复古像素」两套完整主题（含配色、字体、图标与音效）。</li>' +
          '<li><strong>插件包</strong>：内置剪贴板与截图插件，后续拓展 PDF 阅读、浏览器批注、BYOK AI 对话等增强能力。</li>' +
          '<li><strong>授权与保障</strong>：Creem 安全结算，付款后发送许可凭证至邮箱，14 天内可无理由全额退款。</li>' +
          '</ul>' +
          '<div class="nyt-shots-grid">' +
          '<figure class="nyt-shot-card"><img src="asset/theme-retro-seal.jpg" alt="8-Bit 像素浅色模式" loading="lazy"><figcaption>复古像素 · 点阵印章与浅色模式</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/theme-retro-dark.jpg" alt="琥珀复古暗色高亮" loading="lazy"><figcaption>复古像素 · 琥珀金暗色节点</figcaption></figure>' +
          '</div>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="payment">支付与退款说明 →</button></li>' +
          '<li><button type="button" data-panel="terms">服务条款 →</button></li>' +
          '</ul>'
      },
      runtime: {
        eyebrow: 'WINDOWS · 运行与升级说明',
        title: 'Windows 绿色免安装说明',
        html:
          '<p class="nyt-dialog-lead">Twiggo 提供纯单文件绿色运行包（EXE），无需安装即可离线使用。</p>' +
          '<ul>' +
          '<li><strong>零额外依赖</strong>：新版采用全新技术栈，无需安装 Microsoft Edge WebView2 或其他运行时，下载即可在 Windows 10/11 上直接运行。</li>' +
          '<li><strong>免安装无损升级</strong>：所有笔记与授权存储在用户目录（如 <code>AppData</code> / <code>~/.goote</code>），升级时直接替换 <code>.exe</code> 即可保留全部数据。</li>' +
          '<li><strong>SmartScreen 拦截提示</strong>：因暂未购买商业代码签名证书，首次双击若弹出蓝色保护提示，点击<strong>「更多信息」→「仍要运行」</strong>即可。</li>' +
          '</ul>' +
          '<ul class="nyt-dialog-links">' +
          '<li><a href="https://github.com/Uno5and/neinote_website/releases" target="_blank" rel="noopener">GitHub Releases 备用下载 ↓</a></li>' +
          '</ul>'
      },
      privacy: {
        eyebrow: 'PRIVACY POLICY · 更新于 2026-11-16',
        title: '隐私政策',
        html:
          '<p class="nyt-dialog-lead">Neinote 与枝络（Twiggo）坚持本地优先原则，你的笔记、大纲与工作区数据仅保存在你自己的设备上。</p>' +
          '<ul>' +
          '<li><strong>不收集笔记与画像</strong>：无需注册账号，不进行行为统计，也不会将你的笔记内容上传至任何云端服务器。</li>' +
          '<li><strong>购买与支持记录</strong>：通过 Creem 购买扩展包时，我们仅获取订单号、授权状态与邮箱用于交付、3 台设备激活与退款；不接触银行卡信息。</li>' +
          '<li><strong>自带密钥（BYOK）AI</strong>：若启用 AI 能力，密钥仅存本地，请求直连你所选的接口服务商。</li>' +
          '</ul>' +
          '<p>如有查询、导出或删除记录需求，请致信 <a href="mailto:support@tcommon.top">support@tcommon.top</a>，我们将在 30 天内答复。</p>'
      },
      terms: {
        eyebrow: 'TERMS OF SERVICE · 更新于 2026-11-16',
        title: '服务条款',
        html:
          '<p class="nyt-dialog-lead">本条款适用于 Neinote 官网、桌面应用、枝络（Twiggo）及 Early Supporter 扩展包的使用。</p>' +
          '<ul>' +
          '<li><strong>核心永久免费</strong>：核心功能对个人与商业记录永久免费，不设使用限制，不含广告。</li>' +
          '<li><strong>扩展包授权</strong>：Early Supporter（€9.9）为不可转让的一次性买断授权，含持续更新与最多 3 台设备激活额度，14 天内可无理由全额退款。</li>' +
          '<li><strong>内容归属</strong>：你创建的全部笔记与本地文件 100% 归你所有；软件本体与主题资源的知识产权归开发者（Uno5&amp;）所有。</li>' +
          '</ul>'
      },
      payment: {
        eyebrow: 'PAYMENT & REFUNDS',
        title: '支付与退款说明',
        html:
          '<p class="nyt-dialog-lead">由 Creem（creem.io）安全处理支付，无任何订阅与隐藏收费。</p>' +
          '<ol>' +
          '<li><strong>即时交付</strong>：付款后下载链接与许可凭证直接发送至你的邮箱。</li>' +
          '<li><strong>14 天无忧退款</strong>：购买后 14 天内无理由全额退款；超期设备兼容问题可个案沟通处理。</li>' +
          '<li><strong>税费</strong>：由 Creem 按所在地在结算页自动计算。</li>' +
          '</ol>' +
          '<p>退款或订单问题请联系：<a href="mailto:support@tcommon.top">support@tcommon.top</a></p>'
      },
      contact: {
        eyebrow: 'CONTACT & SUPPORT',
        title: '联系与支持',
        html:
          '<p class="nyt-dialog-lead">服务邮箱：<a href="mailto:support@tcommon.top">support@tcommon.top</a></p>' +
          '<p>通常 3 个工作日内回复。来信请简述你的系统环境、软件版本、复现步骤或订单号。</p>' +
          '<ul class="nyt-dialog-links">' +
          '<li><a href="https://github.com/Uno5and/neinote_website/issues/new/choose" target="_blank" rel="noopener">在 GitHub 提交问题或建议 →</a></li>' +
          '</ul>'
      },
      timeline: {
        eyebrow: 'TIMELINE · 缘起与开发历程',
        title: '十次重构，与「枝络（Twiggo）」的诞生',
        html:
          '<p class="nyt-dialog-lead">一个工具党独立开发者的十次重构，从 2025 年 5 月的第一个粗糙原型，走到今天「自动隐藏悬浮 + 主页面双窗口」的枝络。</p>' +
          '<div class="nyt-modal-stats">' +
          '<div class="nyt-modal-stat"><strong>04</strong><span>个阶段</span></div>' +
          '<div class="nyt-modal-stat"><strong>10+</strong><span>次大重构</span></div>' +
          '<div class="nyt-modal-stat"><strong>07</strong><span>个大版本</span></div>' +
          '<div class="nyt-modal-stat"><strong>100+</strong><span>次迭代</span></div>' +
          '</div>' +
          '<h3>关键演进节点</h3>' +
          '<ul>' +
          '<li><strong>2025.05 · 原型起步</strong>：用 bolt.new 搭出首个 Markdown 原型，确立了以真实输入体验为核心的方向。</li>' +
          '<li><strong>跨栈摸索</strong>：先后尝试 Flutter、React / Vue 纯前端与 Tauri 组合，在十余个分支与上百次迭代中打磨交互。</li>' +
          '<li><strong>第 7 次大重构</strong>：确立 React + Go + Wails v3 架构与「贴边自动隐藏悬浮 + 主页面」双窗口范式，诞生核心产品枝络（Twiggo）。</li>' +
          '<li><strong>面向未来</strong>：正在推进 Go + MyGo 原生 Beta 版，追求更轻量的体积与更快的启动响应。</li>' +
          '</ul>' +
          '<h3>陪伴与致意</h3>' +
          '<p>由衷感谢我的奶奶——世界上最伟大的女人！感谢一直陪伴开发岁月的猫咪 Doremi，也感谢没有放弃的自己。</p>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="credits">查看致谢名单 →</button></li>' +
          '<li><a href="story.html">阅读完整开发故事全文 →</a></li>' +
          '</ul>'
      },
      credits: {
        eyebrow: 'CREDITS · 致谢名单',
        title: '致一路启发并支撑 Neinote 与枝络成长的同行者',
        html:
          '<p class="nyt-dialog-lead">谨此感谢一路启发、支撑并陪伴 Neinote 与枝络（Twiggo）成长的工具、先行者与同行者。</p>' +
          '<h3>01 · AI 协同与开发环境</h3>' +
          '<p>Antigravity IDE（90% 代码完成于此）、Xiaomimo Studio、Kiro、Codex、Claudecode、Trae、bolt.new</p>' +
          '<h3>02 · 参考应用（灵感与先行者）</h3>' +
          '<ul>' +
          '<li><strong>笔记与双链</strong>：Notion、Obsidian、Roam Research、Logseq、OneNote、思源笔记</li>' +
          '<li><strong>碎片与图谱</strong>：flomo、Sayit、TreeSheets、Scapple、Project Graph、Boogunote、DEVONthink、myBase、Trilium Notes、Milanote</li>' +
          '<li><strong>写作与排版</strong>：WDTP、小书匠、Scrivener、笔落笔记、Freewriter、Gingko、TeXmacs</li>' +
          '</ul>' +
          '<h3>03 · 核心技术栈与字体</h3>' +
          '<p><strong>核心栈</strong>：React 19、TypeScript、Go、Wails v3、shadcn/ui<br>' +
          '<strong>托管与结算</strong>：GitHub、Cloudflare、Creem<br>' +
          '<strong>字体</strong>：霞鹜新致宋（LXGW Neo ZhiSong）、霞鹜文楷（LXGW WenKai）</p>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="timeline">查看开发历程 →</button></li>' +
          '<li><a href="credits.html">查看完整致谢专页 →</a></li>' +
          '</ul>'
      }
    },
    en: {
      features: {
        eyebrow: 'FEATURES · CORE CAPABILITIES',
        title: 'Three-state floating drawer & all-in-one desktop outliner',
        html:
          '<p class="nyt-dialog-lead">Twiggo pairs a whisper-quiet edge-docked drawer, floating bubble, and sticky-note mode with a deep Markdown tree outliner—glide in to capture, move away to hide.</p>' +
          '<h3>Outlining &amp; Desktop Capture</h3>' +
          '<ul>' +
          '<li><strong>Tree Outliner</strong>: Edge outline, tag trees, <code>@</code> backlinks, doc/block properties, element templates, and fast search.</li>' +
          '<li><strong>Three-State Window &amp; Tray</strong>: Switch smoothly between docked drawer, floating bubble, and sticky-note mode.</li>' +
          '<li><strong>Clipboard Capture</strong>: Automatically captures text and images with searchable history.</li>' +
          '<li><strong>Native Screenshot &amp; Pin</strong>: Region capture directly into your outline or pinned on top of your desktop.</li>' +
          '<li><strong>Browser Clip Bridge</strong>: Receive selected text from your browser straight into your outline tree.</li>' +
          '<li><strong>Voice Transcription</strong>: WASAPI recording with local/cloud speech-to-text.</li>' +
          '<li><strong>Focus Pomodoro</strong>: 25/5 focus timer linked with outline nodes.</li>' +
          '</ul>' +
          '<h3>Local Foundation, Sync &amp; AI</h3>' +
          '<ul>' +
          '<li><strong>SQLite Local Vault</strong>: Incremental persistence, automatic backups, and ZIP export—your data stays 100% yours.</li>' +
          '<li><strong>Multi-Format Importer</strong>: Drag and drop <code>md</code> / <code>txt</code> / <code>boo</code> folders.</li>' +
          '<li><strong>Cloud Sync Engine</strong>: Supports WebDAV and incremental cloud sync.</li>' +
          '<li><strong>AI Companion</strong>: Companion chat, <code>/ai</code> tree generation, and custom model settings.</li>' +
          '<li><strong>Local MCP Server</strong>: Pure Go local interface for external AI tools to read and write notes safely.</li>' +
          '<li><strong>Themes &amp; Bilingual UI</strong>: 6-color themes, multiple skins, and Chinese/English localization.</li>' +
          '</ul>' +
          '<h3>Planned</h3>' +
          '<ul>' +
          '<li><strong>PDF Reader Window</strong>: Read local PDFs on demand and save highlights as outline branches.</li>' +
          '</ul>' +
          '<h3>Interface Highlights</h3>' +
          '<div class="nyt-shots-grid">' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-filter.jpg" alt="Status filter matrix" loading="lazy"><figcaption>Status Matrix: Filter by todo state or star instantly</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-mention.jpg" alt="Bidirectional links" loading="lazy"><figcaption>Bidirectional Links: Type @ to reference daily notes</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-seal.jpg" alt="Seal and signature export" loading="lazy"><figcaption>Seal &amp; Signature: Ceremonial document export</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/twiggo-ui-theme.jpg" alt="Dark and retro themes" loading="lazy"><figcaption>Dark Mode &amp; Dot-paper Texture</figcaption></figure>' +
          '</div>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="compare">See Twiggo &amp; Neinote →</button></li>' +
          '<li><button type="button" data-panel="runtime">Windows Setup &amp; Upgrade Guide →</button></li>' +
          '<li><button type="button" data-panel="pricing">View Pricing &amp; Free Core Promise →</button></li>' +
          '</ul>'
      },
      why: {
        eyebrow: 'WHY TWIGGO · PHILOSOPHY & DEEP DIVE',
        title: 'Why a whisper-quiet floating drawer instead of another heavy app?',
        html:
          '<p class="nyt-dialog-lead">Most note apps force you to switch windows, pick a folder, and wait. Twiggo stays docked invisibly at your screen edge—glide in to capture, move away to hide.</p>' +
          '<h3>Three Friction Points Removed</h3>' +
          '<ul>' +
          '<li><strong>Zero Context Switching</strong>: Capture thoughts mid-flow while coding, reading, or in a meeting without breaking focus.</li>' +
          '<li><strong>Organic Tree Growth</strong>: Infinite outline nodes replace rigid folders, connected via <code>@</code> backlinks and status filters.</li>' +
          '<li><strong>100% Local-First</strong>: Runs offline with no account wall, no cloud lock-in, and clean Markdown export.</li>' +
          '</ul>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="features">View Screenshots &amp; Setup →</button></li>' +
          '<li><button type="button" data-panel="compare">See Twiggo &amp; Neinote →</button></li>' +
          '</ul>'
      },
      compare: {
        eyebrow: 'PRODUCT SUITE · TWIGGO & NEINOTE',
        title: 'Twiggo (Standalone Module) & Neinote (Full Suite)',
        html:
          '<p class="nyt-dialog-lead">The legacy Alpha tech stack has been retired. We now build on a single new stack: <strong>Twiggo</strong> is ready to download standalone, while the full <strong>Neinote</strong> workspace is currently in development.</p>' +
          '<table class="nyt-compare-table">' +
          '<thead><tr><th>Dimension</th><th>Twiggo Standalone (Available Now)</th><th>Neinote Full Suite (In Dev)</th></tr></thead>' +
          '<tbody>' +
          '<tr><td><strong>Role</strong></td><td>Three-state drawer, bubble &amp; sticky-note outliner</td><td>Complete multi-view workspace (includes Twiggo)</td></tr>' +
          '<tr><td><strong>Key Modules</strong></td><td>Tree outliner, clipboard stream, screenshot pin, Pomodoro, browser clip bridge, voice transcription</td><td>Home card overview, outline stage &amp; tabs, TreeSheet &amp; spatial canvas, focus stage &amp; minimap, live tag clustering, Markup stage, slides, calendar timeline</td></tr>' +
          '<tr><td><strong>Shared Core</strong></td><td>SQLite local vault, unified node cards, WebDAV sync, AI companion &amp; <code>/ai</code> tree generation, local MCP Server</td><td>Shares the exact same data vault &amp; outliner core</td></tr>' +
          '<tr><td><strong>Pricing</strong></td><td>Core features free forever</td><td>Core features equally free forever</td></tr>' +
          '</tbody>' +
          '</table>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="features">View Full Twiggo Features →</button></li>' +
          '<li><button type="button" data-panel="runtime">View Setup &amp; Upgrade Guide →</button></li>' +
          '</ul>'
      },
      pricing: {
        eyebrow: 'PRICING · FREE CORE & ONE-TIME ADD-ON',
        title: 'Core features free forever. One-time expansion pack.',
        html:
          '<p class="nyt-dialog-lead">Every core outlining, floating drawer, and local export feature is free forever—no account required, no subscriptions, no paywalls.</p>' +
          '<div class="nyt-pricing-box">' +
          '<div><strong>Early Supporter Pack · <span class="nyt-price-red">€9.9</span></strong><span>One-time purchase · Up to 3 devices · 14-day refund</span></div>' +
          '<a href="https://www.creem.io/payment/prod_VxpSzIiS2k61pxLgti8j1" data-creem-checkout data-creem-theme="light" class="creem-btn" style="display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:12px;border:2px solid #151617;background:#FFBE98;color:#151617;box-shadow:0 3px 0 0 #151617;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;font-size:14px;font-weight:700;line-height:1;cursor:pointer;text-decoration:none"><svg width="15" height="15" viewBox="0 0 121 121" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M22.1102 11C24.1187 11 25.9669 12.0982 26.9281 13.8619L51.2059 58.4106C52.5699 60.9134 55.7048 61.8368 58.2077 60.473C60.7108 59.109 61.6342 55.9742 60.2701 53.4712L41.5466 19.113C39.554 15.4566 42.2004 11 46.3645 11H103.806C107.885 11 110.539 15.2933 108.715 18.9416L65.0579 106.254C63.0356 110.298 57.2654 110.298 55.2431 106.254L11.5863 18.9416C9.76212 15.2933 12.4156 11 16.4946 11H22.1102Z" fill="#151617"/></svg><span>Buy with Creem · €9.9</span></a>' +
          '</div>' +
          '<h3>What is included</h3>' +
          '<ul>' +
          '<li><strong>Theme Pack</strong>: Unlocks full "Chinese Landscape" and "Retro 8-Bit" themes (palettes, fonts, icons, and sound effects).</li>' +
          '<li><strong>Plugin Pack</strong>: Includes Clipboard &amp; Screenshot utilities, plus upcoming PDF reader, browser annotations, and BYOK AI plugins.</li>' +
          '<li><strong>License &amp; Guarantee</strong>: Processed securely by Creem; 3-device activation with rolling updates and a 14-day no-questions-asked refund.</li>' +
          '</ul>' +
          '<div class="nyt-shots-grid">' +
          '<figure class="nyt-shot-card"><img src="asset/theme-retro-seal.jpg" alt="8-Bit light mode" loading="lazy"><figcaption>Retro 8-Bit · Pixel Seal &amp; Light Mode</figcaption></figure>' +
          '<figure class="nyt-shot-card"><img src="asset/theme-retro-dark.jpg" alt="Retro dark mode" loading="lazy"><figcaption>Retro 8-Bit · Amber Gold Dark Outline</figcaption></figure>' +
          '</div>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="payment">Payment &amp; Refunds →</button></li>' +
          '<li><button type="button" data-panel="terms">Terms of Service →</button></li>' +
          '</ul>'
      },
      runtime: {
        eyebrow: 'WINDOWS · SYSTEM & UPGRADE GUIDE',
        title: 'Portable Windows Edition Guide',
        html:
          '<p class="nyt-dialog-lead">Twiggo ships as a single portable executable (.exe)—no installer required and ready to run offline.</p>' +
          '<ul>' +
          '<li><strong>Zero Extra Dependencies</strong>: Built on the new native stack—no Microsoft Edge WebView2 or extra runtime required. Runs directly on Windows 10/11.</li>' +
          '<li><strong>Seamless Upgrade</strong>: Notes and licenses are stored in your user directory (<code>AppData</code> / <code>~/.goote</code>). Replace the <code>.exe</code> directly to upgrade without losing data.</li>' +
          '<li><strong>SmartScreen Prompt</strong>: Until a commercial code-signing certificate is added, click <strong>More info → Run anyway</strong> on the initial Windows Defender SmartScreen notice.</li>' +
          '</ul>' +
          '<ul class="nyt-dialog-links">' +
          '<li><a href="https://github.com/Uno5and/neinote_website/releases" target="_blank" rel="noopener">GitHub Releases Mirror ↓</a></li>' +
          '</ul>'
      },
      privacy: {
        eyebrow: 'PRIVACY POLICY · UPDATED 2026-11-16',
        title: 'Privacy Policy',
        html:
          '<p class="nyt-dialog-lead">Neinote and Twiggo are local-first. Your notes, outlines, and workspace files remain solely on your device.</p>' +
          '<ul>' +
          '<li><strong>Zero Tracking</strong>: No account registration, no behavioral analytics, and no cloud upload of your notes.</li>' +
          '<li><strong>Purchase Records</strong>: When purchasing via Creem, we only receive your order ID, license status, and email for delivery, 3-device activation, and refunds.</li>' +
          '<li><strong>BYOK AI</strong>: If enabled, your API key stays local and requests go directly from your device to your chosen AI provider.</li>' +
          '</ul>' +
          '<p>Contact <a href="mailto:support@tcommon.top">support@tcommon.top</a> to access, export, or delete your order/support records within 30 days.</p>'
      },
      terms: {
        eyebrow: 'TERMS OF SERVICE · UPDATED 2026-11-16',
        title: 'Terms of Service',
        html:
          '<p class="nyt-dialog-lead">These terms govern your use of the Neinote website, desktop app, Twiggo, and Early Supporter Expansion Pack.</p>' +
          '<ul>' +
          '<li><strong>Free Forever Core</strong>: Core features are free for personal and commercial use with no limits or ads.</li>' +
          '<li><strong>Expansion License</strong>: Early Supporter (€9.9) is a non-transferable one-time license covering rolling updates on up to 3 devices, with a 14-day full refund window.</li>' +
          '<li><strong>Ownership</strong>: You own 100% of your notes and local files. Software and theme assets remain the IP of Uno5&amp;.</li>' +
          '</ul>'
      },
      payment: {
        eyebrow: 'PAYMENT & REFUNDS',
        title: 'Payment & Refund Policy',
        html:
          '<p class="nyt-dialog-lead">Payments are securely processed by Creem (creem.io) with zero subscriptions or hidden fees.</p>' +
          '<ol>' +
          '<li><strong>Instant Delivery</strong>: Download links and license keys are emailed immediately after checkout.</li>' +
          '<li><strong>14-Day Refund</strong>: Full no-questions-asked refund within 14 days of purchase.</li>' +
          '<li><strong>Taxes</strong>: Applicable local VAT/sales tax is calculated automatically at checkout by Creem.</li>' +
          '</ol>' +
          '<p>Need help with an order? Email <a href="mailto:support@tcommon.top">support@tcommon.top</a>.</p>'
      },
      contact: {
        eyebrow: 'CONTACT & SUPPORT',
        title: 'Contact & Support',
        html:
          '<p class="nyt-dialog-lead">Support Email: <a href="mailto:support@tcommon.top">support@tcommon.top</a></p>' +
          '<p>We typically reply within 3 business days. Please include your OS version, Twiggo version, and reproduction steps or order ID.</p>' +
          '<ul class="nyt-dialog-links">' +
          '<li><a href="https://github.com/Uno5and/neinote_website/issues/new/choose" target="_blank" rel="noopener">Open a GitHub Issue or Feature Request →</a></li>' +
          '</ul>'
      },
      timeline: {
        eyebrow: 'TIMELINE · ORIGIN & JOURNEY',
        title: 'Ten refactors and the birth of Twiggo',
        html:
          '<p class="nyt-dialog-lead">From a rough prototype in May 2025 to today\'s edge-docked auto-hide drawer and tree outliner, shaped through ten major rewrites.</p>' +
          '<div class="nyt-modal-stats">' +
          '<div class="nyt-modal-stat"><strong>04</strong><span>Stages</span></div>' +
          '<div class="nyt-modal-stat"><strong>10+</strong><span>Refactors</span></div>' +
          '<div class="nyt-modal-stat"><strong>07</strong><span>Major Versions</span></div>' +
          '<div class="nyt-modal-stat"><strong>100+</strong><span>Iterations</span></div>' +
          '</div>' +
          '<h3>Milestones</h3>' +
          '<ul>' +
          '<li><strong>May 2025 · First Prototype</strong>: Built the initial Markdown prototype with bolt.new, anchored in real daily writing workflows.</li>' +
          '<li><strong>Cross-Stack Exploration</strong>: Experimented with Flutter, React/Vue, and Tauri across more than a dozen branches.</li>' +
          '<li><strong>7th Major Rewrite</strong>: Settled on React + Go + Wails v3 and the dual-window floating drawer paradigm—giving birth to Twiggo.</li>' +
          '<li><strong>Looking Ahead</strong>: Building the native Go + MyGo Beta for an even smaller footprint and instant startup.</li>' +
          '</ul>' +
          '<h3>With Gratitude</h3>' +
          '<p>Heartfelt thanks to my grandmother—the greatest woman in the world—and to my cat Doremi for keeping me company through every late-night build.</p>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="credits">View Credits →</button></li>' +
          '<li><a href="story.html">Read Full Dev Story →</a></li>' +
          '</ul>'
      },
      credits: {
        eyebrow: 'CREDITS · ACKNOWLEDGMENTS',
        title: 'Tools, pioneers, and companions behind Neinote & Twiggo',
        html:
          '<p class="nyt-dialog-lead">With sincere gratitude to the tools, pioneers, and friends who inspired and supported Twiggo along the way.</p>' +
          '<h3>01 · AI Collaboration & Dev Tools</h3>' +
          '<p>Antigravity IDE (90% of code written here), Xiaomimo Studio, Kiro, Codex, Claudecode, Trae, bolt.new</p>' +
          '<h3>02 · Inspirations & Pioneers</h3>' +
          '<ul>' +
          '<li><strong>Notes & Linking</strong>: Notion, Obsidian, Roam Research, Logseq, OneNote, SiYuan</li>' +
          '<li><strong>Capture & Graphs</strong>: flomo, Sayit, TreeSheets, Scapple, Project Graph, Boogunote, DEVONthink, myBase, Trilium Notes, Milanote</li>' +
          '<li><strong>Writing & Typesetting</strong>: WDTP, Xiaoshujiang, Scrivener, Biluo, Freewriter, Gingko, TeXmacs</li>' +
          '</ul>' +
          '<h3>03 · Stack, Infrastructure & Fonts</h3>' +
          '<p><strong>Core Stack</strong>: React 19, TypeScript, Go, Wails v3, shadcn/ui<br>' +
          '<strong>Hosting & Payments</strong>: GitHub, Cloudflare, Creem<br>' +
          '<strong>Fonts</strong>: LXGW Neo ZhiSong, LXGW WenKai</p>' +
          '<ul class="nyt-dialog-links">' +
          '<li><button type="button" data-panel="timeline">View Dev Timeline →</button></li>' +
          '<li><a href="credits.html">Open Full Credits Page →</a></li>' +
          '</ul>'
      }
    }
  };

  /* ---------- 3. Capture-Connect-Convey 液态文字切换 ---------- */
  function setupGooeyWordmark() {
    if (reduceMotion) return;
    var host = document.getElementById('hero-wordmark');
    var group = document.getElementById('gooey-group');
    var t1 = document.getElementById('gooey-t1');
    var t2 = document.getElementById('gooey-t2');
    var blurEl = document.getElementById('gooey-blur');
    if (!host || !group || !t1 || !t2 || !blurEl) return;

    var words = ['Capture', 'Connect', 'Convey'];
    var idx = 0;
    var active = t1;
    var standby = t2;
    var morphing = false;
    var timerId = 0;
    var DURATION = 4200;
    var HOLD = 1600;
    var STD_PEAK = 5.0;

    host.classList.add('is-gooey');

    function easeInOut(p) {
      return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    }

    function morphNext() {
      if (morphing) return;
      morphing = true;
      var nextIdx = (idx + 1) % words.length;
      standby.textContent = words[nextIdx];
      standby.setAttribute('opacity', '0');
      group.style.filter = 'url(#gooey-morph)';

      var start = performance.now();
      function frame(now) {
        var p = Math.min(1, (now - start) / DURATION);
        var e = easeInOut(p);
        var blur = Math.sin(p * Math.PI) * STD_PEAK;

        blurEl.setAttribute('stdDeviation', blur.toFixed(2));
        active.setAttribute('opacity', (1 - e).toFixed(3));
        standby.setAttribute('opacity', e.toFixed(3));
        active.setAttribute('transform', 'translate(0,' + (e * 4).toFixed(2) + ')');
        standby.setAttribute('transform', 'translate(0,' + ((e - 1) * 4).toFixed(2) + ')');

        if (p < 1) {
          requestAnimationFrame(frame);
        } else {
          blurEl.setAttribute('stdDeviation', '0');
          group.style.filter = 'none';
          active.setAttribute('opacity', '0');
          active.removeAttribute('transform');
          standby.setAttribute('opacity', '1');
          standby.removeAttribute('transform');
          var tmp = active;
          active = standby;
          standby = tmp;
          idx = nextIdx;
          morphing = false;
          scheduleNext();
        }
      }
      requestAnimationFrame(frame);
    }

    function scheduleNext() {
      clearTimeout(timerId);
      if (document.hidden) return;
      timerId = setTimeout(morphNext, HOLD);
    }

    host.addEventListener('mouseenter', function () {
      clearTimeout(timerId);
      morphNext();
    });

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && !morphing) scheduleNext();
    });

    scheduleNext();
  }

  /* ---------- 4. 从 version.json 同步最新下载信息 ---------- */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHttpUrl(raw, fallback) {
    var trimmed = String(raw == null ? '' : raw).trim();
    return /^https?:\/\/\S+$/i.test(trimmed) ? trimmed : fallback;
  }

  function inferChannel(ver, explicit) {
    var ch = String(explicit == null ? '' : explicit).trim().toLowerCase();
    if (ch === 'stable' || ch === 'beta') return ch;
    return /^(?:beta|alpha)-|-beta|-alpha/i.test(String(ver == null ? '' : ver).trim()) ? 'beta' : 'stable';
  }

  function formatDisplayVersion(ver) {
    var trimmed = String(ver == null ? '' : ver).trim();
    if (!trimmed) return '';
    return /^\d/.test(trimmed) ? ('v' + trimmed) : trimmed;
  }

  var latestRelease = {
    version: 'beta-2.0.1',
    channel: 'beta',
    tag: 'v2.0.1-beta',
    releaseDate: '2026-12-26',
    downloadUrl: 'https://download.tcommon.top/twiggo-beta-2.0.1.exe',
    sizeMB: '40',
    sha256: '69f1888d4d42f955066fcb822a00ef1165e5402124ea0ee777edc6b1c2f6a08a',
    changelog: [
      '枝络 (Twiggo) Beta 2.0.1 发布：新增开启本地 MCP Server（纯 Go 本地接口供外部 AI 读写）',
      '关闭贴边增强枝岛模块，保持独立抽屉体验更轻量',
      '内置 SQLite 本地库、统一大纲核、剪贴板/截图/语音/剪藏桥、番茄钟与 WebDAV 云同步',
      'Neinote（累牍空间）持续开发中，核心功能永久免费'
    ]
  };

  function buildFeedbackHref() {
    return 'https://github.com/Uno5and/neinote_website/issues/new?template=bug_report.yml&version=' +
      encodeURIComponent(latestRelease.version) +
      '&channel=' + encodeURIComponent(latestRelease.channel);
  }

  function getDownloadFilename() {
    var cleanUrl = String(latestRelease.downloadUrl || '').split('?')[0].split('#')[0];
    var parts = cleanUrl.split('/');
    var last = parts[parts.length - 1];
    return last && last.indexOf('.exe') !== -1 ? last : ('twiggo-' + latestRelease.version + '.exe');
  }

  function renderDownloadMeta() {
    var dlBtn = document.getElementById('hero-download-btn');
    var navDlBtn = document.getElementById('nav-download-btn');
    var dirDl = document.getElementById('dir-download-link');
    var dlMeta = document.getElementById('hero-download-meta');
    var filename = getDownloadFilename();
    var dlUrl = safeHttpUrl(latestRelease.downloadUrl, 'https://download.tcommon.top/twiggo-beta-2.0.1.exe');
    var isStable = latestRelease.channel === 'stable';
    var dict = UI_TEXT[currentLang] || UI_TEXT.zh;

    if (dlBtn) {
      dlBtn.href = dlUrl;
      dlBtn.setAttribute('download', filename);
      var btnLabel = dlBtn.querySelector('[data-i18n="heroDownloadAlpha"]');
      if (btnLabel) {
        btnLabel.textContent = isStable ? dict.heroDownloadStable : dict.heroDownloadAlpha;
      }
    }
    if (navDlBtn) {
      navDlBtn.href = dlUrl;
      navDlBtn.setAttribute('download', filename);
    }
    if (dirDl) {
      dirDl.href = dlUrl;
      dirDl.setAttribute('download', filename);
    }
    if (dlMeta) {
      var verSpan = document.createElement('span');
      verSpan.className = 'nyt-ver-accent';
      verSpan.textContent = formatDisplayVersion(latestRelease.version);

      var channelLabel = currentLang === 'en'
        ? (isStable ? 'Stable' : 'Beta')
        : (isStable ? '正式版' : 'Beta 版');
      var leadText = document.createTextNode('Windows 10/11 · Twiggo ');
      var tailText = document.createTextNode(
        currentLang === 'en'
          ? (' (' + channelLabel + ', ~' + latestRelease.sizeMB + ' MB) · Standalone Module · Neinote in Dev')
          : ('（' + channelLabel + '，约 ' + latestRelease.sizeMB + ' MB）· 独立模块可用 · Neinote 完整版开发中')
      );

      if (typeof dlMeta.replaceChildren === 'function') {
        dlMeta.replaceChildren(leadText, verSpan, tailText);
      } else {
        dlMeta.textContent = '';
        dlMeta.appendChild(leadText);
        dlMeta.appendChild(verSpan);
        dlMeta.appendChild(tailText);
      }
    }
  }

  function syncVersionInfo() {
    renderDownloadMeta();
    fetch('version.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('version.json fetch failed');
        return res.json();
      })
      .then(function (data) {
        if (!data || typeof data !== 'object') return;
        if (data.version) latestRelease.version = String(data.version).trim();
        latestRelease.channel = inferChannel(latestRelease.version, data.channel);
        if (data.tag) latestRelease.tag = String(data.tag).trim();
        if (data.releaseDate) latestRelease.releaseDate = String(data.releaseDate).trim();
        var directUrl = safeHttpUrl(data.assetUrl, '') || safeHttpUrl(data.downloadUrl, '');
        if (directUrl) latestRelease.downloadUrl = directUrl;
        if (data.sha256) latestRelease.sha256 = String(data.sha256).trim();
        if (data.size) latestRelease.sizeMB = String(Math.max(1, Math.round(data.size / (1024 * 1024))));
        if (Array.isArray(data.changelog) && data.changelog.length) latestRelease.changelog = data.changelog;
        renderDownloadMeta();

        var dialog = document.getElementById('nyt-dialog');
        if (dialog && dialog.open && activePanelKey === 'changelog') {
          openPanelContent('changelog');
        }
      })
      .catch(function () {});
  }

  /* ---------- 5. 应用中英文切换 ---------- */
  var activePanelKey = null;

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hans';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (e) {}

    var dict = UI_TEXT[currentLang];
    document.title = dict.pageTitle;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) nodes[i].textContent = dict[key];
    }

    var langLabel = document.getElementById('nyt-lang-label');
    if (langLabel && dict.langLabel) langLabel.textContent = dict.langLabel;

    var langItems = document.querySelectorAll('[data-set-lang]');
    for (var j = 0; j < langItems.length; j++) {
      var itemLang = langItems[j].getAttribute('data-set-lang');
      langItems[j].classList.toggle('is-active', itemLang === currentLang);
    }

    updateThemeButtonLabel();

    renderDownloadMeta();

    var dialog = document.getElementById('nyt-dialog');
    if (dialog && dialog.open && activePanelKey) {
      openPanelContent(activePanelKey);
    }
  }

  function buildChangelogPanel() {
    var items = (latestRelease.changelog || []).map(function (line) {
      return '<li>' + escapeHtml(line) + '</li>';
    }).join('');
    var isEn = currentLang === 'en';
    var displayVer = formatDisplayVersion(latestRelease.version);
    var channelBadge = latestRelease.channel === 'stable' ? 'STABLE' : 'BETA';
    var filename = escapeHtml(getDownloadFilename());
    var dlUrl = escapeHtml(safeHttpUrl(latestRelease.downloadUrl, 'https://download.tcommon.top/twiggo-beta-2.0.1.exe'));
    var fbHref = escapeHtml(buildFeedbackHref());
    var shaBlock = latestRelease.sha256
      ? ('<h3>SHA-256</h3><p class="nyt-sha-line"><code>' + escapeHtml(latestRelease.sha256) + '</code></p>')
      : '';
    return {
      eyebrow: 'CHANGELOG · ' + channelBadge + ' · ' + String(displayVer).toUpperCase() + ' · ' + String(latestRelease.releaseDate),
      title: isEn ? 'Release Notes (' + displayVer + ')' : '版本更新日志（' + displayVer + '）',
      html:
        '<p class="nyt-dialog-lead">' +
        (isEn
          ? 'Latest Windows ' + escapeHtml(channelBadge) + ' build (~' + escapeHtml(latestRelease.sizeMB) + ' MB), released on ' + escapeHtml(latestRelease.releaseDate) + '.'
          : '最新 Windows ' + escapeHtml(channelBadge) + ' 客户端版本（约 ' + escapeHtml(latestRelease.sizeMB) + ' MB），发布于 ' + escapeHtml(latestRelease.releaseDate) + '。') +
        '</p>' +
        '<h3>' + (isEn ? 'What\'s New' : '本次更新内容') + '</h3>' +
        '<ul>' + items + '</ul>' +
        shaBlock +
        '<ul class="nyt-dialog-links">' +
        '<li><a href="' + dlUrl + '" download="' + filename + '">' +
        (isEn ? 'Download ' + escapeHtml(displayVer) + ' →' : '下载 ' + escapeHtml(displayVer) + ' 安装包 →') + '</a></li>' +
        '<li><a href="https://github.com/Uno5and/neinote_website/releases" target="_blank" rel="noopener">' +
        (isEn ? 'All GitHub Releases →' : '查看历史版本归档 →') + '</a></li>' +
        '<li><a href="' + fbHref + '" target="_blank" rel="noopener">' +
        (isEn ? 'Report an Issue →' : '反馈此版本问题 →') + '</a></li>' +
        '</ul>'
    };
  }

  function openPanelContent(key) {
    var data = key === 'changelog'
      ? buildChangelogPanel()
      : ((PANELS[currentLang] && PANELS[currentLang][key]) || PANELS.zh[key]);
    if (!data) return false;
    activePanelKey = key;
    document.getElementById('nyt-dialog-eyebrow').textContent = data.eyebrow;
    document.getElementById('nyt-dialog-title').textContent = data.title;
    var bodyEl = document.getElementById('nyt-dialog-body');
    bodyEl.innerHTML = data.html;
    bodyEl.scrollTop = 0;
    return true;
  }

  /* ---------- 6. 模态阅读抽屉 (<dialog>) ---------- */
  function setupDialog() {
    var dialog = document.getElementById('nyt-dialog');
    var closeBtn = document.getElementById('nyt-dialog-close');
    if (!dialog) return;

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-panel]');
      if (!trigger) return;
      e.preventDefault();
      closeAllDropdowns();
      if (openPanelContent(trigger.getAttribute('data-panel')) && !dialog.open) {
        dialog.showModal();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dialog.close();
      });
    }

    dialog.addEventListener('close', function () {
      activePanelKey = null;
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      var outside = function (e) {
        var r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      var pressedOutside = false;
      dialog.addEventListener('pointerdown', function (e) {
        pressedOutside = outside(e);
      });
      dialog.addEventListener('pointerup', function (e) {
        if (pressedOutside && outside(e)) dialog.close();
      });
    }
  }

  /* ---------- 7. 主题切换（NYT 报纸 / 青绿山水） ---------- */
  var THEME_STORAGE_KEY = 'neinote-nyt-theme';
  var THEMES = ['nyt', 'shanshui'];
  var THEME_LABELS = {
    zh: { nyt: '极简', shanshui: '青绿' },
    en: { nyt: 'Light', shanshui: 'Jade' }
  };
  var currentTheme = 'nyt';
  try {
    var savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (THEMES.indexOf(savedTheme) !== -1) currentTheme = savedTheme;
  } catch (e) {}

  function updateThemeButtonLabel() {
    var btn = document.getElementById('nyt-theme-toggle');
    if (!btn) return;
    var map = THEME_LABELS[currentLang] || THEME_LABELS.zh;
    var label = map[currentTheme] || map.nyt;
    var prefix = currentLang === 'en' ? 'Theme: ' : '切换主题（当前：';
    var suffix = currentLang === 'en' ? '' : '）';
    btn.setAttribute('title', prefix + label + suffix);
    btn.setAttribute('aria-label', prefix + label + suffix);
  }

  function applyTheme(theme) {
    currentTheme = THEMES.indexOf(theme) !== -1 ? theme : 'nyt';
    if (currentTheme === 'nyt') {
      document.documentElement.removeAttribute('data-nyt-theme');
    } else {
      document.documentElement.setAttribute('data-nyt-theme', currentTheme);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch (e) {}
    updateThemeButtonLabel();
  }

  /* ---------- 8. 导航栏下拉菜单（故事 / 语言） ---------- */
  function closeAllDropdowns() {
    var openDrops = document.querySelectorAll('.nyt-dropdown.is-open, .nyt-lang-dropdown.is-open');
    for (var i = 0; i < openDrops.length; i++) {
      openDrops[i].classList.remove('is-open');
      var trigger = openDrops[i].querySelector('[aria-expanded]');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }
  }

  function setupDropdowns() {
    document.addEventListener('click', function (e) {
      var langPick = e.target.closest('[data-set-lang]');
      if (langPick) {
        applyLanguage(langPick.getAttribute('data-set-lang'));
        closeAllDropdowns();
        return;
      }

      var trigger = e.target.closest('.nyt-dropdown-trigger, #nyt-lang-toggle');
      if (trigger) {
        e.stopPropagation();
        var host = trigger.closest('.nyt-dropdown, .nyt-lang-dropdown');
        var willOpen = host && !host.classList.contains('is-open');
        closeAllDropdowns();
        if (host && willOpen) {
          host.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
        return;
      }

      if (!e.target.closest('.nyt-dropdown-menu')) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllDropdowns();
    });
  }

  /* ---------- 9. 顶部导航栏滚动缩小与半透明 ---------- */
  function setupScrollHeader() {
    var header = document.querySelector('.nyt-header');
    if (!header) return;
    function syncHeader() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupGooeyWordmark();
    syncVersionInfo();
    setupDialog();
    setupDropdowns();
    setupScrollHeader();
    applyTheme(currentTheme);
    applyLanguage(currentLang);

    var themeBtn = document.getElementById('nyt-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var nextIdx = (THEMES.indexOf(currentTheme) + 1) % THEMES.length;
        applyTheme(THEMES[nextIdx]);
      });
    }
  });
})();
