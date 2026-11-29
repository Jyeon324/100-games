/* =========================================================
   HOMEMAKERS v4 — interactions
   ========================================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. header ---------- */
  var hdr = $('#hdr');
  var onScroll = function () {
    hdr.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 2. mobile menu ---------- */
  var burger = $('#burger');
  var mnav = $('#mnav');
  var setMenu = function (open) {
    mnav.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    mnav.setAttribute('aria-hidden', open ? 'false' : 'true');
  };
  burger.addEventListener('click', function () {
    setMenu(!mnav.classList.contains('is-open'));
  });
  $('#mnavClose').addEventListener('click', function () { setMenu(false); });
  $$('#mnav a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  /* ---------- 3. reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var counters = new WeakMap();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var parent = el.parentNode;
        var i = counters.get(parent) || 0;
        counters.set(parent, i + 1);
        el.style.setProperty('--d', Math.min(i * 0.07, 0.4) + 's');
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    $$('.reveal').forEach(function (el) { io.observe(el); });

    var ctaTitle = $('.cta__title');
    if (ctaTitle) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io2.unobserve(en.target); }
        });
      }, { threshold: 0.2 });
      io2.observe(ctaTitle);
    }
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    var ct = $('.cta__title'); if (ct) ct.classList.add('is-in');
  }

  /* ---------- 4. work data ---------- */
  var DATA = {
    battery: {
      no: '01', title: '배터리상회',
      sector: '자동차 배터리 출장 교체 · 서울·인천·경기',
      desc: '서울·인천·경기에서 자동차 배터리를 출장 교체하는 서비스 사이트입니다. 차량 위치와 차종을 접수하는 3단계 안내, 무료 출장 지역 안내, 지역별 콘텐츠를 한 구조에 담았습니다. 자체 도메인 batterysanghoe.com을 연결해 운영 중입니다.',
      specs: [['TYPE', '지역 서비스 · 커스텀 도메인'], ['BUILT', '접수 3단계 · 무료 출장 지역 · 지역별 콘텐츠'], ['DOMAIN', 'batterysanghoe.com'], ['OPEN', '2026']],
      link: 'https://batterysanghoe.com', img: 'assets/img/battery.webp'
    },
    watddak: {
      no: '02', title: '왔다뻥',
      sector: '배관·하수구 막힘 출장 · 경기 성남·분당',
      desc: '경기 성남·분당을 기반으로 서울·경기·충청까지 출동하는 배관 막힘 서비스 사이트입니다. 첫 화면에서 서비스 지역과 상담 전화번호를 바로 보여주고, 하수구·싱크대·변기 등 증상을 골라 접수하는 폼을 배치했습니다.',
      specs: [['TYPE', '원페이지 랜딩'], ['BUILT', '증상 선택형 상담 폼 · 서비스 지역 안내 · 작업 기록'], ['PAGE', '1'], ['OPEN', '2026']],
      link: 'https://whatddaclone.imweb.me', img: 'assets/img/whatddak.webp'
    },
    smart: {
      no: '03', title: '스마트의전',
      sector: '상조·장례 후불제 · 부산·울산·경남',
      desc: '가장 급한 순간에 찾는 사이트인 만큼 첫 화면에 24시간 대표번호를 크게 두었습니다. 장례 접수부터 사후 행정 안내까지 5단계로 정리하고, 가입비 없는 후불제라는 조건을 신뢰 지표로 전면에 세웠습니다.',
      specs: [['TYPE', '기업·지역 다페이지'], ['BUILT', '24시간 대표번호 · 장례 절차 5단계 · 제휴 안내'], ['PAGE', '5'], ['OPEN', '2026']],
      link: 'https://smart24service.imweb.me', img: 'assets/img/smart.webp'
    },
    mymotor: {
      no: '04', title: '마이모터',
      sector: '산업용 스텝·BLDC 모터 · B2B 쇼핑몰',
      desc: '산업용 스텝모터·BLDC 모터를 다루는 B2B 쇼핑몰입니다. 아임웹 쇼핑몰 위에 스텝모터 토크 간편 계산기를 직접 얹어, 리드스크류 이송이나 원판 회전에 필요한 토크를 먼저 계산해 보게 했습니다.',
      specs: [['TYPE', 'B2B 쇼핑몰'], ['BUILT', '토크 계산기(커스텀 코드) · 선택 가이드 · 기술 상담 동선'], ['PAGE', '7'], ['OPEN', '2026']],
      link: 'https://mymotorcorp32076.imweb.me', img: 'assets/img/mymotor.webp'
    }
  };
  var ORDER = ['battery', 'watddak', 'smart', 'mymotor'];

  /* ---------- 5. hero live preview ---------- */
  var pvImg = $('#pvImg');
  var pvUrl = $('#pvUrl');
  var pvOpen = $('#pvOpen');
  var ptabs = $$('.ptab');
  var current = 'battery';
  var timer = null;

  function setPreview(key, userAction) {
    if (!DATA[key]) return;
    current = key;
    var d = DATA[key];
    ptabs.forEach(function (t) {
      var on = t.getAttribute('data-preview') === key;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (!pvImg || !pvUrl) return;
    if (pvImg.getAttribute('src') === d.img) { pvUrl.textContent = d.link.replace(/^https?:\/\//, ''); pvOpen.setAttribute('data-open', key); pvOpen.setAttribute('aria-label', d.title + ' 상세 보기'); return; }
    pvImg.classList.add('is-fading');
    var next = new Image();
    next.onload = function () {
      pvImg.src = d.img;
      pvImg.alt = d.title + ' 홈페이지 첫 화면';
      requestAnimationFrame(function () { pvImg.classList.remove('is-fading'); });
    };
    next.onerror = function () { pvImg.classList.remove('is-fading'); };
    next.src = d.img;
    pvUrl.textContent = d.link.replace(/^https?:\/\//, '');
    pvOpen.setAttribute('data-open', key);
    pvOpen.setAttribute('aria-label', d.title + ' 상세 보기');
    if (userAction) stopAuto();
  }

  function startAuto() {
    if (reduce || timer) return;
    timer = setInterval(function () {
      var i = ORDER.indexOf(current);
      setPreview(ORDER[(i + 1) % ORDER.length]);
    }, 5200);
  }
  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  ptabs.forEach(function (t) {
    t.addEventListener('click', function () { setPreview(t.getAttribute('data-preview'), true); });
  });
  var preview = $('#preview');
  if (preview) {
    preview.addEventListener('mouseenter', stopAuto);
    preview.addEventListener('mouseleave', startAuto);
    preview.addEventListener('focusin', stopAuto);
    startAuto();
  }

  /* ---------- 6. modal ---------- */
  var modal = $('#modal');
  var mImg = $('#modalImg'), mTitle = $('#modalTitle'), mSector = $('#modalSector'),
      mDesc = $('#modalDesc'), mSpecs = $('#modalSpecs'), mLink = $('#modalLink'), mNo = $('#modalLabel');
  var lastFocus = null;
  var openKey = null;

  function render(key) {
    var d = DATA[key]; if (!d) return;
    openKey = key;
    mImg.src = d.img;
    mImg.alt = d.title + ' 홈페이지 화면';
    mNo.innerHTML = '<span>' + d.no + '</span>작업 <i>WORK</i>';
    mTitle.textContent = d.title;
    mSector.textContent = d.sector;
    mDesc.textContent = d.desc;
    mSpecs.innerHTML = d.specs.map(function (r) {
      return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
    }).join('');
    mLink.href = d.link;
    $('.modal__panel').scrollTop = 0;
  }

  function openModal(key) {
    if (!DATA[key]) return;
    lastFocus = document.activeElement;
    render(key);
    document.body.classList.add('no-scroll');
    modal.hidden = false;
    $('.modal__panel').scrollTop = 0;
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
    setTimeout(function () { $('.modal__close').focus({ preventScroll: true }); }, 80);
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(function () {
      modal.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, 340);
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-open]');
    if (trigger) {
      var key = trigger.getAttribute('data-open');
      if (key && DATA[key]) {
        e.preventDefault();
        stopAuto();
        openModal(key);
      }
      return;
    }
    if (e.target.closest('[data-close]')) { closeModal(); }
  });

  $('#modalPrev').addEventListener('click', function () {
    var i = ORDER.indexOf(openKey);
    render(ORDER[(i - 1 + ORDER.length) % ORDER.length]);
  });
  $('#modalNext').addEventListener('click', function () {
    var i = ORDER.indexOf(openKey);
    render(ORDER[(i + 1) % ORDER.length]);
  });

  /* focus trap + keys */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!modal.hidden) { closeModal(); return; }
      if (mnav.classList.contains('is-open')) { setMenu(false); return; }
    }
    if (modal.hidden) return;
    if (e.key === 'ArrowLeft') { $('#modalPrev').click(); }
    if (e.key === 'ArrowRight') { $('#modalNext').click(); }
    if (e.key !== 'Tab') return;
    var focusables = $$('a[href], button:not([disabled])', modal).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- 7. FAQ accordion ---------- */
  var accItems = $$('.acc__item');
  accItems.forEach(function (item) {
    var btn = $('.acc__q', item);
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      accItems.forEach(function (other) {
        other.classList.remove('is-open');
        $('.acc__q', other).setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 8. active nav ---------- */
  var navLinks = $$('.nav a');
  var navTargets = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window && navTargets.every(Boolean)) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = navTargets.indexOf(en.target);
        navLinks.forEach(function (a, j) { a.classList.toggle('is-active', i === j); });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    navTargets.forEach(function (t) { spy.observe(t); });
  }

  /* ---------- 9. smooth anchor offset ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
