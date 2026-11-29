/* =========================================================
   HOMEMAKERS v4 — editorial studio interactions
   ========================================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 0. intro ---------- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { document.body.classList.add('loaded'); });
  });

  /* ---------- 1. header state ---------- */
  var hdr = $('#hdr');
  var darkZones = $$('.dark-zone');
  var bar = $('#progress span');

  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 16);
    var band = 40;
    var dark = darkZones.some(function (z) {
      var r = z.getBoundingClientRect();
      return r.top <= band && r.bottom >= band;
    });
    hdr.classList.toggle('is-dark', dark);

    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- 2. mobile menu ---------- */
  var burger = $('#burger');
  var mnav = $('#mnav');
  var mnavClose = $('#mnavClose');

  function setMenu(open) {
    mnav.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    mnav.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) { mnavClose.focus(); }
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!mnav.classList.contains('is-open')); });
  if (mnavClose) mnavClose.addEventListener('click', function () { setMenu(false); });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- 3. reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var p = el.parentNode;
        var i = p.__i || 0;
        p.__i = i + 1;
        if (!reduce) el.style.transitionDelay = Math.min(i * 0.07, 0.42) + 's';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el) { io.observe(el); });

    var ctaTitle = $('.cta__title');
    if (ctaTitle) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io2.unobserve(en.target); }
        });
      }, { threshold: 0.2 });
      $$('.cta__title, .manifesto__q').forEach(function (el) { io2.observe(el); });
    }
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    $$('.cta__title, .manifesto__q').forEach(function (t) { t.classList.add('is-in'); });
  }

  /* ---------- 4. work data ---------- */
  var DATA = {
    watddak: {
      no: '01', fig: 'FIG. 01', name: '왔다뻥', short: '원페이지',
      sector: '배관·하수구 막힘 출장 · 경기 성남·분당',
      desc: '경기 성남·분당을 기반으로 서울·경기·충청까지 출동하는 배관 막힘 서비스 사이트입니다. 첫 화면에서 서비스 지역과 상담 전화를 바로 보여주고, 하수구·싱크대·변기처럼 증상을 골라 접수하는 폼을 붙였습니다. 실제 작업 기록과 직업 사례를 함께 두어 상담 전에 신뢰를 쌓습니다.',
      specs: [
        ['TYPE', '원페이지 랜딩'],
        ['INCLUDED', '증상 선택형 상담 폼 · 서비스 지역 안내 · 작업 기록 연동'],
        ['PAGES', '1페이지'],
        ['OPENED', '2026']
      ],
      link: 'https://whatddaclone.imweb.me', img: 'assets/img/whatddak.webp'
    },
    smart: {
      no: '02', fig: 'FIG. 02', name: '스마트의전', short: '기업·지역',
      sector: '상조·장례 후불제 · 부산·울산·경남',
      desc: '가장 급한 순간에 찾는 사이트인 만큼 첫 화면에 24시간 대표번호를 크게 두었습니다. 장례 접수부터 사후 행정 안내까지 5단계로 나눠 정리하고, 가입비 없는 후불제라는 조건을 신뢰 지표로 전면에 세웠습니다.',
      specs: [
        ['TYPE', '기업·지역 다페이지'],
        ['INCLUDED', '24시간 대표번호 · 장례 절차 5단계 · 기업 제휴 안내'],
        ['PAGES', '5페이지'],
        ['OPENED', '2026']
      ],
      link: 'https://smart24service.imweb.me', img: 'assets/img/smart.webp'
    },
    battery: {
      no: '03', fig: 'FIG. 03', name: '배터리상회', short: '자체 도메인',
      sector: '자동차 배터리 출장 교체 · 서울·인천·경기',
      desc: '서울·인천·경기에서 자동차 배터리를 출장 교체하는 서비스 사이트입니다. 차량 위치와 차종을 접수하는 3단계 안내, 무료 출장 지역 안내, 지역별 이야기 글을 한 구조에 담았습니다. 자체 도메인(batterysanghoe.com)으로 운영 중입니다.',
      specs: [
        ['TYPE', '지역 서비스 · 자체 도메인'],
        ['INCLUDED', '접수 3단계 · 무료 출장 지역 안내 · 지역별 콘텐츠'],
        ['DOMAIN', 'batterysanghoe.com'],
        ['OPENED', '2026']
      ],
      link: 'https://batterysanghoe.com', img: 'assets/img/battery.webp'
    },
    mymotor: {
      no: '04', fig: 'FIG. 04', name: '마이모터', short: 'B2B 쇼핑몰',
      sector: '산업용 스텝·BLDC 모터 · B2B 쇼핑몰',
      desc: '산업용 스텝모터·BLDC 모터를 다루는 B2B 쇼핑몰입니다. 쇼핑몰 안에 토크 간편 계산기 페이지를 두고, 용도별 선택 가이드와 기술 상담 동선을 붙여 상담 전에 스펙을 좁히게 만들었습니다.',
      specs: [
        ['TYPE', 'B2B 쇼핑몰'],
        ['INCLUDED', '토크 간편 계산기 페이지 · 용도별 선택 가이드 · 기술 상담 동선'],
        ['PAGES', '7페이지'],
        ['OPENED', '2026']
      ],
      link: 'https://mymotorcorp32076.imweb.me', img: 'assets/img/mymotor.webp'
    }
  };

  /* ---------- 5. work list: hover preview ---------- */
  var wlist = $('#wlist');
  var wprev = $('#wprev');
  var wprevImg = $('#wprevImg');
  var wprevNo = $('#wprevNo');
  var wprevName = $('#wprevName');
  var rows = $$('.wrow');

  if (fine && wprev) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, showing = false;
    var W = 352, H = 260;

    var loop = function () {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      wprev.style.left = cx + 'px';
      wprev.style.top = cy + 'px';
      raf = requestAnimationFrame(loop);
    };

    var place = function (e) {
      var vw = window.innerWidth, vh = window.innerHeight;
      var x = e.clientX + 28;
      var y = e.clientY - H * 0.5;
      if (x + W > vw - 16) x = e.clientX - W - 28;
      if (y < 16) y = 16;
      if (y + H > vh - 16) y = vh - H - 16;
      tx = x; ty = y;
      if (!raf) { cx = tx; cy = ty; loop(); }
    };

    var show = function (el) {
      var d = DATA[el.getAttribute('data-work')];
      if (!d) return;
      wprevImg.src = d.img;
      wprevNo.textContent = d.no;
      wprevName.textContent = d.name;
      el.classList.add('is-hover');
      if (!showing) {
        showing = true;
        wprev.classList.add('is-on');
        if (!raf) { cx = tx; cy = ty; loop(); }
      }
    };

    var hide = function () {
      showing = false;
      wprev.classList.remove('is-on');
      rows.forEach(function (r) { r.classList.remove('is-hover'); });
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    };

    rows.forEach(function (el) {
      el.addEventListener('mouseenter', function (e) { place(e); show(el); });
      el.addEventListener('mousemove', place);
      el.addEventListener('mouseleave', hide);
      el.addEventListener('focus', function () {
        var r = el.getBoundingClientRect();
        place({ clientX: r.left + r.width * 0.55, clientY: r.top + r.height * 0.5 });
        show(el);
      });
      el.addEventListener('blur', hide);
    });

    wlist.addEventListener('mouseleave', hide);
  }

  /* ---------- 6. modal ---------- */
  var modal = $('#modal');
  var lastFocus = null;
  var mImg = $('#modalImg'), mFig = $('#modalFig'), mCap = $('#modalCap'),
      mNo = $('#modalNo'), mShort = $('#modalSectorShort'), mTitle = $('#modalTitle'),
      mSector = $('#modalSector'), mDesc = $('#modalDesc'), mSpecs = $('#modalSpecs'),
      mLink = $('#modalLink');

  function openModal(key) {
    var d = DATA[key];
    if (!d) return;
    lastFocus = document.activeElement;

    mImg.src = d.img;
    mImg.alt = d.name + ' 홈페이지 화면';
    mFig.textContent = d.fig;
    mCap.textContent = d.name;
    mNo.textContent = d.no;
    mShort.textContent = d.short;
    mTitle.textContent = d.name;
    mSector.textContent = d.sector;
    mDesc.textContent = d.desc;
    mSpecs.innerHTML = d.specs.map(function (r) {
      return '<div class="row"><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
    }).join('');
    mLink.href = d.link;

    document.body.classList.add('no-scroll');
    if (wprev) wprev.classList.remove('is-on');
    modal.hidden = false;
    requestAnimationFrame(function () { modal.classList.add('is-open'); });
    setTimeout(function () {
      var c = $('.modal__close', modal);
      if (c) c.focus();
    }, 60);
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(function () {
      modal.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 400);
  }

  rows.forEach(function (el) {
    el.addEventListener('click', function () { openModal(el.getAttribute('data-work')); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        openModal(el.getAttribute('data-work'));
      }
    });
  });
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      if (mnav && mnav.classList.contains('is-open')) setMenu(false);
    }
    if (e.key === 'Tab' && !modal.hidden) {
      var f = $$('a[href],button:not([disabled])', modal).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- 7. accordion ---------- */
  $$('.acc__q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.acc__item');
      var open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
      /* close siblings for a calmer editorial rhythm */
      if (open) {
        $$('.acc__item').forEach(function (other) {
          if (other !== item && other.classList.contains('is-open')) {
            other.classList.remove('is-open');
            var oq = $('.acc__q', other);
            if (oq) oq.setAttribute('aria-expanded', 'false');
          }
        });
      }
    });
  });

  /* ---------- 8. anchors ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.scrollY - (id === '#top' ? 0 : 66);
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      if (mnav && mnav.classList.contains('is-open')) setMenu(false);
    });
  });

  /* ---------- 9. keep images decoded before showing ---------- */
  Object.keys(DATA).forEach(function (k) {
    var i = new Image();
    i.src = DATA[k].img;
  });
}());
