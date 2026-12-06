/* 陈阳 · 探索记录
   三件小事：语言切换、旧地址映射、章节高亮。
   没有依赖，file:// 直接打开也能用。 */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ------------------------------------------------------------ 语言切换 */
  var langBtn = document.getElementById('langBtn');
  var STORE_KEY = 'site-lang';

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
    if (langBtn) {
      langBtn.textContent = lang === 'en' ? '中文' : 'EN';
      langBtn.setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* 隐私模式忽略 */ }

  /* ?lang=en 可以直接分享英文版，不写入本地偏好 */
  var queryLang = null;
  try {
    queryLang = new URLSearchParams(window.location.search).get('lang');
  } catch (e) { /* 老浏览器忽略 */ }
  if (queryLang === 'en' || queryLang === 'zh') { saved = queryLang; }

  applyLang(saved === 'en' ? 'en' : 'zh');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'en' ? 'zh' : 'en';
      applyLang(next);
      try { localStorage.setItem(STORE_KEY, next); } catch (e) { /* ignore */ }

      /* 手动切换后去掉 ?lang=，否则刷新会又被参数拉回英文 */
      if (window.history && window.history.replaceState) {
        try {
          var url = new URL(window.location.href);
          if (url.searchParams.has('lang')) {
            url.searchParams.delete('lang');
            window.history.replaceState(null, '', url.pathname + url.search + url.hash);
          }
        } catch (e) { /* ignore */ }
      }
    });
  }

  /* ------------------------------------------------------- 旧地址仍可用 */
  /* 老版本是 #/work/b 这种路由，现在单页只有章节锚点，做一次温和的映射。 */
  var legacyMap = [
    [/^#\/home$/, 'home'],
    [/^#\/work(\/.*)?$/, 'work'],
    [/^#\/(about|cv)$/, 'about'],
    [/^#\/contact$/, 'contact'],
    [/^#\/(notes|method)$/, 'method']
  ];
  if (location.hash && location.hash.indexOf('#/') === 0) {
    var mapped = null;
    legacyMap.forEach(function (pair) {
      if (!mapped && pair[0].test(location.hash)) { mapped = pair[1]; }
    });
    if (mapped) {
      try { history.replaceState(null, '', '#' + mapped); } catch (e) { location.hash = mapped; }
      var target = document.getElementById(mapped);
      if (target) { target.scrollIntoView(); }
    }
  }

  /* ------------------------------------------------------------ 章节高亮 */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var visible = new Map();

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });

      var bestId = null;
      var bestRatio = 0;
      visible.forEach(function (ratio, id) {
        if (ratio > bestRatio) { bestRatio = ratio; bestId = id; }
      });

      navLinks.forEach(function (a) {
        var target = (a.getAttribute('href') || '').replace('#', '');
        a.classList.toggle('is-active', Boolean(bestId) && target === bestId);
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] });

    sections.forEach(function (s) { spy.observe(s); });
  }
})();
