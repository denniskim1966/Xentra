/* HOMEMAKER — shared behaviour: navigation, accordions, filter, calculator, form */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------------- header state ---------------- */
  var header = document.querySelector('.site-head');
  function onScroll() { if (header) header.classList.toggle('stuck', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- desktop dropdown ---------------- */
  var dropItems = Array.prototype.slice.call(document.querySelectorAll('.mi.has-sub'));
  function closeAllDrop(except) {
    dropItems.forEach(function (it) {
      if (it === except) return;
      it.classList.remove('open');
      var b = it.querySelector('.mi-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  dropItems.forEach(function (it) {
    var btn = it.querySelector('.mi-btn');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var open = it.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      closeAllDrop(it);
    });
    it.addEventListener('mouseenter', function () { btn.setAttribute('aria-expanded', 'true'); });
    it.addEventListener('mouseleave', function () {
      if (!it.classList.contains('open')) btn.setAttribute('aria-expanded', 'false');
    });
    it.addEventListener('focusout', function (e) {
      if (!it.contains(e.relatedTarget)) {
        it.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.mi.has-sub')) closeAllDrop(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDrop(null);
      var openMi = document.querySelector('.mi.open .mi-btn');
      if (openMi) openMi.focus();
    }
  });

  /* ---------------- mobile menu + accordion ---------------- */
  var burger = document.getElementById('burger');
  var mm = document.getElementById('mobileMenu');
  function setMenu(open) {
    if (!mm || !burger) return;
    mm.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = open && window.innerWidth <= 1080 ? 'hidden' : '';
  }
  if (burger && mm) {
    burger.addEventListener('click', function () { setMenu(!mm.classList.contains('open')); });
    mm.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    Array.prototype.forEach.call(mm.querySelectorAll('.mgroup-btn'), function (btn) {
      btn.addEventListener('click', function () {
        var g = btn.parentElement;
        var open = g.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && mm.classList.contains('open')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mm.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
  }

  /* ---------------- reveal ---------------- */
  var items = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('on'); });
  }

  /* ---------------- FAQ ---------------- */
  var faqButtons = document.querySelectorAll('.q > button');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute('aria-expanded') === 'true';
      var scope = btn.closest('.faq') || document;
      scope.querySelectorAll('.q > button').forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        if (b.nextElementSibling) b.nextElementSibling.style.maxHeight = null;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
  window.addEventListener('resize', function () {
    document.querySelectorAll('.q > button[aria-expanded="true"]').forEach(function (b) {
      var p = b.nextElementSibling;
      if (p) p.style.maxHeight = p.scrollHeight + 'px';
    });
  });

  /* ---------------- portfolio filter ---------------- */
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.pcard');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (x) { x.setAttribute('aria-pressed', x === f ? 'true' : 'false'); });
      var c = f.dataset.filter;
      cards.forEach(function (card) {
        card.classList.toggle('hide', c !== 'all' && card.dataset.cat !== c);
      });
    });
  });

  /* ---------------- time saving calculator (server page) ---------------- */
  var bars = document.getElementById('bars');
  if (bars && document.getElementById('n-quote')) {
    var RATE = 0.7;
    var citems = [
      { id: 'quote', label: '견적' },
      { id: 'book', label: '예약' },
      { id: 'inq', label: '문의' },
      { id: 'doc', label: '자료' }
    ];
    citems.forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'brow';
      row.innerHTML = '<span>' + it.label + '</span><span class="track"><span class="fill" id="fill-' + it.id +
        '"></span></span><em id="val-' + it.id + '">0h</em>';
      bars.appendChild(row);
    });
    var clampNum = function (v, min, max, fallback) {
      v = parseFloat(v);
      if (isNaN(v)) return fallback;
      return Math.max(min, Math.min(max, v));
    };
    var calc = function () {
      var totalMin = 0, per = {};
      citems.forEach(function (it) {
        var n = clampNum(document.getElementById('n-' + it.id).value, 0, 999, 0);
        var t = clampNum(document.getElementById('t-' + it.id).value, 1, 120, 1);
        var saved = n * t * RATE;
        per[it.id] = saved;
        totalMin += saved;
      });
      var hours = totalMin / 60;
      var maxSaved = Math.max.apply(null, citems.map(function (i) { return per[i.id]; }).concat([1]));
      document.getElementById('total').textContent = hours.toFixed(1);
      document.getElementById('year').textContent = Math.round(hours * 12).toLocaleString('ko-KR');
      document.getElementById('day').textContent = (hours / 20).toFixed(1);
      var best = citems.reduce(function (a, b) { return per[a.id] >= per[b.id] ? a : b; });
      document.getElementById('sub').textContent = hours > 0
        ? '가장 큰 부분은 ' + best.label + ' 업무입니다. 하루 ' + (hours / 20).toFixed(1) + '시간이 돌아옵니다.'
        : '입력값을 조정하면 바로 계산됩니다.';
      citems.forEach(function (it) {
        document.getElementById('val-' + it.id).textContent = (per[it.id] / 60).toFixed(1) + 'h';
        document.getElementById('fill-' + it.id).style.width = Math.round(per[it.id] / maxSaved * 100) + '%';
      });
    };
    citems.forEach(function (it) {
      var range = document.getElementById('r-' + it.id);
      var num = document.getElementById('n-' + it.id);
      var time = document.getElementById('t-' + it.id);
      range.addEventListener('input', function () { num.value = range.value; calc(); });
      num.addEventListener('input', function () {
        range.value = Math.min(300, clampNum(num.value, 0, 999, 0));
        calc();
      });
      time.addEventListener('input', calc);
      time.addEventListener('change', function () { time.value = clampNum(time.value, 1, 120, 1); calc(); });
    });
    calc();
  }

  /* ---------------- contact form ---------------- */
  var form = document.getElementById('inquiry');
  if (form) {
    var sent = document.getElementById('sent');
    var sentText = document.getElementById('sentText');
    var sentMail = document.getElementById('sentMail');
    var lastBody = '';
    var val = function (id) { var el = document.getElementById(id); return el ? (el.value || '').trim() : ''; };

    /* prefill from ?plan= */
    var params = new URLSearchParams(window.location.search);
    var plan = params.get('plan');
    var PLAN_MAP = {
      standard: ['A. 첫 홈페이지 (라이트 25만 / 스탠다드 50만)', '50만 원 (스탠다드)'],
      light: ['A. 첫 홈페이지 (라이트 25만 / 스탠다드 50만)', '25만 원 (라이트)'],
      custom: ['E. AI + 커스텀 맞춤 (100만 원부터)', '100만 원 이상 (기능 확장 포함)'],
      global: ['D. 국·영문 B2B (프리미엄 100만)', '100만 원 (프리미엄)'],
      corporate: ['B. 리뉴얼 (스탠다드 50만)', '50만 원 (스탠다드)'],
      server: ['C. 견적·예약·카탈로그 기능 (프리미엄 100만 / 서버구축)', '100만 원 이상 (기능 확장 포함)'],
      care: ['F. 오픈 후 유지보수·운영', ''],
      ai: ['G. AI 검색 콘텐츠·노출', '']
    };
    if (plan && PLAN_MAP[plan]) {
      var sel = document.getElementById('f-type');
      var budget = document.getElementById('f-budget');
      if (sel) sel.value = PLAN_MAP[plan][0];
      if (budget && PLAN_MAP[plan][1]) budget.value = PLAN_MAP[plan][1];
      form.dataset.plan = plan;
    }

    var compose = function () {
      var lines = [
        '홈메이커 무료 진단 신청',
        '',
        '성함: ' + val('f-name'),
        '회사·매장: ' + (val('f-company') || '-'),
        '연락처: ' + val('f-phone'),
        '이메일: ' + (val('f-email') || '-'),
        '관심 분야: ' + val('f-type'),
        '예산: ' + (val('f-budget') || '미정'),
        '',
        '지금 상황:',
        (val('f-msg') || '-'),
        '',
        '(페이지: ' + location.href + ')'
      ];
      return lines.join('\n');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      ['f-name', 'f-phone', 'f-type'].forEach(function (id) {
        var el = document.getElementById(id);
        el.classList.toggle('err', !el.value.trim());
        if (!el.value.trim()) bad.push(el);
      });
      var agree = document.getElementById('f-agree');
      var agreeWrap = agree ? agree.closest('.agree') : null;
      if (agreeWrap) agreeWrap.classList.toggle('err', !agree.checked);
      if (agree && !agree.checked) bad.push(agree);
      if (bad.length) { bad[0].focus(); return; }

      lastBody = compose();
      var subject = encodeURIComponent('[홈메이커] 무료 진단 신청 — ' + (val('f-company') || val('f-name')));
      var href = 'mailto:dennis.kim@xentra.co.kr?subject=' + subject + '&body=' + encodeURIComponent(lastBody);
      sentMail.href = href;
      sentText.textContent = lastBody.replace(/\n/g, ' · ');
      sent.classList.add('on');
      window.location.href = href;
    });

    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var btn = copyBtn;
        var done = function () { btn.textContent = '복사되었습니다'; setTimeout(function () { btn.textContent = '내용 복사'; }, 1800); };
        var fallback = function () {
          var ta = document.createElement('textarea');
          ta.value = lastBody;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (_) { }
          ta.remove();
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastBody).then(done, fallback);
        } else { fallback(); }
      });
    }
  }
})();
