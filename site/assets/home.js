/* CHEN Yang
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
    document.querySelectorAll('img[data-alt-en]').forEach(function (img) {
      img.alt = img.getAttribute('data-alt-' + lang);
    });
    document.title = lang === 'zh' ? '陈阳 · 游戏与交互媒体' : 'CHEN Yang · Games & Interactive Media';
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

  applyLang(saved === 'zh' ? 'zh' : 'en');

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'en' ? 'zh' : 'en';
      applyLang(next);
      try { localStorage.setItem(STORE_KEY, next); } catch (e) { /* ignore */ }

      /* 手动切换后同步 ?lang=，否则刷新会又被参数拉回英文 */
      if (window.history && window.history.replaceState) {
        try {
          var url = new URL(window.location.href);
          {
            url.searchParams.set('lang', next);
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

  if (sections.length && navLinks.length) {
    var frame = 0;

    function updateActive() {
      frame = 0;
      /* A position-based spy also works for short final sections: at the
         bottom of the page the Contact block can never reach the middle band
         of the viewport. */
      var marker = window.scrollY + window.innerHeight * 0.42;
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) current = section;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      navLinks.forEach(function (a) {
        var target = (a.getAttribute('href') || '').replace('#', '');
        a.classList.toggle('is-active', target === current.id);
      });
    }

    function requestUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', updateActive);
    updateActive();
  }
})();
