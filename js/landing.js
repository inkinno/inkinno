/* 언어 전환. 한국어는 본문에, 영어는 data-en* 속성에 있고, 나머지는 i18n/<언어>.json 이 영어 문장을 열쇠로 갖는다. */
(function () {
  var root = document.documentElement, sel = document.getElementById('lang'), ko = new Map(), dict = {}, turn = 0;
  var codes = [].map.call(sel.options, function (o) { return o.value; });
  var alias = { nb: 'no', nn: 'no', tl: 'fil', 'in': 'id', pt: 'pt-BR' };
  var play = { 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW' };
  function find(tag) {
    if (!tag) return '';
    var l = String(tag).toLowerCase(), s = l.split(/[-_]/)[0];
    if (s === 'zh') s = /hant|tw|hk|mo/.test(l) ? 'zh-Hant' : 'zh-Hans';
    s = alias[s] || s;
    return codes.indexOf(s) >= 0 ? s : '';
  }
  function tr(e) { return Object.prototype.hasOwnProperty.call(dict, e) ? dict[e] : e; }
  function swap(attr, get, set) {
    document.querySelectorAll('[' + attr + ']').forEach(function (el) {
      var saved = ko.get(el) || {};
      if (!(attr in saved)) { saved[attr] = get(el); ko.set(el, saved); }
      set(el, root.lang === 'ko' ? saved[attr] : tr(el.getAttribute(attr)));
    });
  }
  function put(name) { return [function (e) { return e.getAttribute(name); }, function (e, v) { e.setAttribute(name, v); }]; }
  function show(lang, words) {
    dict = words; root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr'; sel.value = lang;
    swap('data-en', function (e) { return e.innerHTML; }, function (e, v) { e.innerHTML = v; });
    swap('data-en-alt', put('alt')[0], put('alt')[1]);
    swap('data-en-label', put('aria-label')[0], put('aria-label')[1]);
    swap('data-en-content', put('content')[0], put('content')[1]);
    document.querySelectorAll('[data-shot]').forEach(function (e) { e.src = e.dataset.shot + lang + '.webp'; });
    document.querySelectorAll('[data-store]').forEach(function (a) {
      a.href = 'https://play.google.com/store/apps/details?id=' + a.dataset.store + '&hl=' + (play[lang] || lang);
    });
    root.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  function font(lang) {
    var old = document.getElementById('langfont'); if (old) old.remove();
    if (lang === 'ko' || lang === 'en') return;
    var l = document.createElement('link'); l.id = 'langfont'; l.rel = 'stylesheet'; l.href = 'fonts/' + lang + '.css'; document.head.append(l);
  }
  function go(lang) {
    var mine = ++turn; font(lang);
    if (lang === 'ko' || lang === 'en') return show(lang, {});
    fetch('i18n/' + lang + '.json').then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (w) { if (mine === turn) show(lang, w); })
      .catch(function () { if (mine === turn) { font('en'); show('en', {}); } });
  }
  window.T = function (k, e) { return root.lang === 'ko' ? k : tr(e); };
  sel.addEventListener('change', function () { try { localStorage.setItem('inkinno_lang', sel.value); } catch (e) {} go(sel.value); });
  var stored; try { stored = localStorage.getItem('inkinno_lang'); } catch (e) {}
  var want = [new URLSearchParams(location.search).get('lang'), stored].concat(navigator.languages || [navigator.language]).map(find).filter(Boolean)[0] || 'en';
  if (want !== 'ko') show('en', {}); // 번역을 받는 동안 영어를 보여 준다
  go(want);
})();
