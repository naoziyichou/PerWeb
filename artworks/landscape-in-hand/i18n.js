/* Bilingual interface for Landscape in Hand.
   An explicit ?lang= wins; otherwise use the stored choice, then English. */
(function () {
  'use strict';
  var STORE = 'landscape-lang';
  var query = null;
  try { query = new URLSearchParams(location.search).get('lang'); } catch (e) { /* ignore */ }
  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) { /* ignore */ }
  var lang = query === 'zh' || query === 'en' ? query : (saved === 'zh' ? 'zh' : 'en');

  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.documentElement.setAttribute('data-lang', lang);

  function text(el, zh, en) {
    el.setAttribute('data-i18n', '');
    el.setAttribute('data-zh', zh);
    el.setAttribute('data-en', en);
    el.textContent = lang === 'zh' ? zh : en;
  }

  function apply() {
    var zh = lang === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('data-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = el.getAttribute(zh ? 'data-zh' : 'data-en');
      if (value !== null) el.textContent = value;
    });
    document.querySelectorAll('[data-aria-en]').forEach(function (el) {
      el.setAttribute('aria-label', el.getAttribute(zh ? 'data-aria-zh' : 'data-aria-en'));
    });
    document.querySelectorAll('[data-title-en]').forEach(function (el) {
      el.setAttribute('title', el.getAttribute(zh ? 'data-title-zh' : 'data-title-en'));
    });
    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.textContent = zh ? 'EN' : '中文';
      toggle.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    }
    var back = document.getElementById('portfolio-link');
    if (back) back.href = '../../index.html?lang=' + lang + '#work';
  }

  function ready() {
    apply();
    var toggle = document.getElementById('lang-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      window.LandscapeLang.set(lang === 'zh' ? 'en' : 'zh');
    });
  }

  window.LandscapeLang = {
    get lang() { return lang; },
    get zh() { return lang === 'zh'; },
    t: function (zh, en) { return lang === 'zh' ? zh : en; },
    text: text,
    apply: apply,
    set: function (next) {
      if (next !== 'zh' && next !== 'en') return;
      lang = next;
      try { localStorage.setItem(STORE, lang); } catch (e) { /* ignore */ }
      try {
        var url = new URL(location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* ignore */ }
      apply();
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
