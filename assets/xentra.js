/* XENTRA — shared interactions (header, mobile nav, reveal, mailto form) */
(function () {
  'use strict';
  var d = document;
  var root = d.documentElement;
  root.classList.add('js');

  /* ---------- header state ---------- */
  var head = d.querySelector('.site-head');
  function onScroll() {
    if (head) head.classList.toggle('solid', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  var burger = d.querySelector('.burger');
  var mnav = d.getElementById('mnav');
  function closeNav() {
    if (!mnav || !burger) return;
    mnav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', '메뉴 열기');
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080) closeNav();
    });
  }

  /* ---------- scroll reveal ---------- */
  var items = d.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- mailto forms ---------- */
  var forms = d.querySelectorAll('form[data-form]');
  Array.prototype.forEach.call(forms, function (form) {
    var done = form.parentNode.querySelector('.form-done');
    var to = form.getAttribute('data-mailto') || 'dennis.kim@xentra.co.kr';
    var prefix = form.getAttribute('data-prefix') || '[젠트라 홈페이지 문의]';

    function val(name) {
      var el = form.elements[name];
      return el && el.value ? el.value.trim() : '';
    }
    function setInvalid(name, bad, msg) {
      var el = form.elements[name];
      if (!el) return;
      var wrap = el.closest('.field') || el.closest('.consent');
      if (!wrap) return;
      wrap.classList.toggle('invalid', bad);
      var err = wrap.querySelector('.err');
      if (err && msg) err.textContent = msg;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var name = val('name');
      var phone = val('phone');
      var email = val('email');

      setInvalid('name', !name, '성함을 입력해 주세요.'); if (!name) ok = false;
      var contactOk = !!(phone || email);
      setInvalid('phone', !contactOk, '전화번호 또는 이메일 중 하나를 남겨 주세요.'); if (!contactOk) ok = false;
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setInvalid('email', true, '이메일 형식을 확인해 주세요.'); ok = false; }
      else setInvalid('email', false);
      var msg = val('message');
      setInvalid('message', !msg, '문의 내용을 간단히 적어 주세요.'); if (!msg) ok = false;
      var consent = form.elements['consent'];
      if (consent && !consent.checked) { setInvalid('consent', true); ok = false; } else setInvalid('consent', false);

      if (!ok) {
        var firstBad = form.querySelector('.invalid');
        if (firstBad) {
          var f = firstBad.querySelector('input,select,textarea');
          if (f) f.focus({ preventScroll: false });
        }
        return;
      }

      var topic = val('topic') || '일반 문의';
      var known = { name:1, org:1, phone:1, email:1, topic:1, message:1, consent:1 };
      var extras = [];
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || known[el.name]) return;
        if (el.type === 'checkbox' || el.type === 'radio' || el.type === 'submit' || el.type === 'button') return;
        var v = (el.value || '').trim();
        if (!v) return;
        extras.push((el.getAttribute('data-label') || el.placeholder || el.name) + ': ' + v);
      });
      var lines = [
        '젠트라비즈니스파트너스 홈페이지 문의',
        '',
        '성함: ' + name,
        '회사·기관: ' + (val('org') || '(미기재)'),
        '연락처: ' + (phone || '(미기재)'),
        '이메일: ' + (email || '(미기재)'),
        '문의 분야: ' + topic
      ].concat(extras, [
        '',
        '문의 내용',
        '------------------------------',
        msg,
        '------------------------------',
        '',
        '보낸 곳: ' + location.host + location.pathname
      ]);
      var body = lines.join('\n');
      var subject = prefix + ' ' + topic + ' - ' + name;
      var href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

      if (done) {
        form.style.display = 'none';
        done.classList.add('show');
        var ta = done.querySelector('textarea');
        var link = done.querySelector('a.mail-link');
        if (ta) ta.value = body;
        if (link) link.setAttribute('href', href);
        var summ = done.querySelector('[data-summary]');
        if (summ) summ.textContent = name + ' · ' + topic + ' · ' + (phone || email);
        done.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // hand off to the mail client; the panel stays as fallback if no client opens
        window.setTimeout(function () { window.location.href = href; }, 350);
      } else {
        window.location.href = href;
      }
    });

    var copyBtn = done ? done.querySelector('[data-copy]') : null;
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var ta = done.querySelector('textarea');
        if (!ta) return;
        var label = copyBtn.querySelector('span') || copyBtn;
        function ok() { label.textContent = '복사되었습니다'; window.setTimeout(function () { label.textContent = '내용 복사'; }, 2200); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(ta.value).then(ok, function () { ta.select(); d.execCommand('copy'); ok(); });
        } else {
          ta.select(); d.execCommand('copy'); ok();
        }
      });
    }
  });

  /* ---------- year ---------- */
  Array.prototype.forEach.call(d.querySelectorAll('[data-year]'), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
