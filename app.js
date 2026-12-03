/* م. صبحي عبدالسلام — مهندس زراعي (سكربت نموذجي، بدون خادم)
   - بحث فوري يصفّي بطاقات الاستشارات والمرئيات والكتب والمقالات
   - قائمة جوال + سلايدر رئيسي + سلايدر تحديثات + نافذة تفاصيل + فلترة المرئيات حسب التصنيف
   - عرض صفحات التفاصيل (consultation.html / article.html) حسب معرّف في الرابط
   - نموذج اتصال تجريبي (رسالة نجاح محلية، لا إرسال فعلي) */
(function () {
  'use strict';

  /* ---------- قائمة الجوال ---------- */
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('mainMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '✕' : '☰';
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { menu.classList.remove('open'); toggle.textContent = '☰'; }
    });
  }

  /* ---------- نافذة التفاصيل ---------- */
  var modal = document.getElementById('modal');
  var modalTitle = document.getElementById('modalTitle');
  var modalBody = document.getElementById('modalBody');
  function openModal(title, body) {
    if (!modal) { return; }
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) { return; }
    modal.hidden = true;
    document.body.style.overflow = '';
  }
  if (modal) {
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }
  document.querySelectorAll('.video-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-title'), card.getAttribute('data-desc') + ' (درس نموذجي — يُستبدل برابط فيديو حقيقي عند النشر.)');
    });
  });
  document.querySelectorAll('.book-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-title'), card.getAttribute('data-desc') + ' (دليل نموذجي — يُستبدل بملف PDF حقيقي عند النشر.)');
    });
  });
  document.querySelectorAll('.article-row').forEach(function (row) {
    row.addEventListener('click', function () {
      var id = row.getAttribute('data-id');
      if (id) { window.location.href = 'article.html?id=' + id; }
    });
  });

  /* ---------- صفحات التفاصيل (حسب ?id=) ---------- */
  var detailRoot = document.getElementById('detailRoot');
  if (detailRoot && window.AGRI_DATA) {
    var params = new URLSearchParams(window.location.search);
    var kind = detailRoot.getAttribute('data-kind'); // consultation | article
    var id = parseInt(params.get('id') || '', 10);
    var list = kind === 'article' ? window.AGRI_DATA.ARTICLES : window.AGRI_DATA.CONSULTATIONS;
    var item = null;
    for (var i = 0; i < list.length; i++) { if (list[i].id === id) { item = list[i]; break; } }
    var titleEl = document.getElementById('detailTitle');
    var chipsEl = document.getElementById('detailChips');
    var bodyEl = document.getElementById('detailBody');
    var prevEl = document.getElementById('detailPrev');
    var nextEl = document.getElementById('detailNext');
    if (item) {
      document.title = item.title + ' — م. صبحي عبدالسلام';
      titleEl.textContent = item.title;
      chipsEl.innerHTML = '';
      (item.cats || [item.cat]).forEach(function (c) {
        var li = document.createElement('li');
        li.textContent = c;
        chipsEl.appendChild(li);
      });
      bodyEl.innerHTML = '';
      var paras = kind === 'article' ? item.body : [item.answer];
      paras.forEach(function (p) {
        var el = document.createElement('p');
        el.textContent = p;
        bodyEl.appendChild(el);
      });
      var idx = list.indexOf(item);
      var base = kind === 'article' ? 'article.html?id=' : 'consultation.html?id=';
      if (idx > 0) {
        prevEl.href = base + list[idx - 1].id;
        prevEl.textContent = '→ ' + list[idx - 1].title;
      } else { prevEl.style.visibility = 'hidden'; }
      if (idx < list.length - 1) {
        nextEl.href = base + list[idx + 1].id;
        nextEl.textContent = list[idx + 1].title + ' ←';
      } else { nextEl.style.visibility = 'hidden'; }
    } else {
      titleEl.textContent = 'المحتوى غير موجود';
      bodyEl.innerHTML = '';
      var p = document.createElement('p');
      p.textContent = 'عذرًا، لم نجد هذا العنصر. جرّب العودة إلى القائمة الرئيسية للقسم.';
      bodyEl.appendChild(p);
      prevEl.style.visibility = 'hidden';
      nextEl.style.visibility = 'hidden';
    }
  }

  /* ---------- البحث الفوري (بطاقات الصفحة الحالية) ---------- */
  var cards = Array.prototype.slice.call(
    document.querySelectorAll('.consult-card, .video-card, .book-card, .article-row')
  );
  var input = document.getElementById('searchInput');
  var resultsBox = document.getElementById('searchResults');
  var banner = document.getElementById('searchBanner');

  function normalize(s) {
    return (s || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/أ|إ|آ/g, 'ا').replace(/ى/g, 'ي').trim();
  }
  function matches(card, q) {
    var hay = normalize(card.getAttribute('data-title') + ' ' + card.getAttribute('data-cat') + ' ' + card.getAttribute('data-type'));
    return hay.indexOf(q) !== -1;
  }
  function clearFilter() {
    cards.forEach(function (c) { c.style.display = ''; });
    if (banner) { banner.hidden = true; }
    if (input) { input.value = ''; }
    if (resultsBox) { resultsBox.hidden = true; }
  }
  function applyFilter(q, hits) {
    hits = hits || cards.filter(function (c) { return matches(c, q); });
    cards.forEach(function (c) { c.style.display = hits.indexOf(c) !== -1 ? '' : 'none'; });
    if (!banner) { return; }
    banner.innerHTML = '';
    var span = document.createElement('span');
    span.textContent = 'نتائج البحث: ' + hits.length + ' نتيجة عن «' + input.value.trim() + '»';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'إظهار الكل ✕';
    btn.addEventListener('click', clearFilter);
    banner.appendChild(span);
    banner.appendChild(btn);
    banner.hidden = false;
  }
  function runSearch() {
    if (!input || !resultsBox) { return; }
    var q = normalize(input.value);
    if (q.length < 2) {
      resultsBox.hidden = true;
      if (q.length === 0) { clearFilter(); }
      return;
    }
    var hits = cards.filter(function (c) { return matches(c, q); });
    resultsBox.innerHTML = '';
    if (hits.length === 0) {
      var d = document.createElement('div');
      d.className = 'no-res';
      d.textContent = 'لا توجد نتائج مطابقة لـ «' + input.value.trim() + '»';
      resultsBox.appendChild(d);
    } else {
      hits.slice(0, 8).forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = '';
        var t = document.createElement('span');
        t.textContent = c.getAttribute('data-title');
        var s = document.createElement('small');
        s.textContent = c.getAttribute('data-type') + ' • ' + c.getAttribute('data-cat');
        b.appendChild(t); b.appendChild(s);
        b.addEventListener('click', function () {
          resultsBox.hidden = true;
          applyFilter(q);
          if (typeof c.scrollIntoView === 'function') { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        });
        resultsBox.appendChild(b);
      });
    }
    resultsBox.hidden = false;
    applyFilter(q, hits);
  }
  if (input && resultsBox) {
    input.addEventListener('input', runSearch);
    var searchBtn = document.getElementById('searchBtn');
    if (searchBtn) { searchBtn.addEventListener('click', function () { runSearch(); input.focus(); }); }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); runSearch(); } });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-box')) { resultsBox.hidden = true; }
    });
  }

  /* ---------- فلترة المرئيات حسب التصنيف ---------- */
  var videoCards = Array.prototype.slice.call(document.querySelectorAll('.video-card'));
  document.querySelectorAll('.cat-tile').forEach(function (tile) {
    tile.addEventListener('click', function () {
      var cat = tile.getAttribute('data-cat');
      var active = tile.classList.contains('active');
      document.querySelectorAll('.cat-tile').forEach(function (t) { t.classList.remove('active'); });
      if (active) {
        videoCards.forEach(function (c) { c.style.display = ''; });
        return;
      }
      tile.classList.add('active');
      videoCards.forEach(function (c) {
        c.style.display = (c.getAttribute('data-cat') === cat) ? '' : 'none';
      });
      var grid = document.getElementById('videoGrid');
      if (grid && typeof grid.scrollIntoView === 'function') { grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ---------- سلايدر آخر التحديثات ---------- */
  var updates = [
    { t: 'دليل جديد: زراعة القمح خطوة بخطوة', b: 'تمت إضافة دليل شامل لزراعة القمح من تجهيز التربة حتى الحصاد، مع جداول الري والتسميد.' },
    { t: 'تحديث قسم الاستشارات', b: 'تمت إضافة استشارات جديدة في الري والتسميد ومكافحة الآفات، بناءً على أسئلة المزارعين.' },
    { t: 'إصدار جديد: دليل الري بالتنقيط', b: 'صدر دليل عملي لأنظمة الري الحديثة: التصميم والتركيب والصيانة وترشيد المياه.' }
  ];
  var updEl = document.getElementById('updSlide');
  if (updEl) {
    var updIdx = 0, updTimer = null;
    var updH3 = updEl.querySelector('h3');
    var updP = updEl.querySelector('p');
    function showUpdate(i) {
      updIdx = (i + updates.length) % updates.length;
      updH3.textContent = updates[updIdx].t;
      updP.textContent = updates[updIdx].b;
    }
    function startUpdTimer() {
      stopUpdTimer();
      updTimer = setInterval(function () { showUpdate(updIdx + 1); }, 5000);
    }
    function stopUpdTimer() { if (updTimer) { clearInterval(updTimer); updTimer = null; } }
    var updPrev = document.getElementById('updPrev');
    var updNext = document.getElementById('updNext');
    if (updPrev) { updPrev.addEventListener('click', function () { showUpdate(updIdx - 1); startUpdTimer(); }); }
    if (updNext) { updNext.addEventListener('click', function () { showUpdate(updIdx + 1); startUpdTimer(); }); }
    startUpdTimer();
  }

  /* ---------- السلايدر الرئيسي ---------- */
  var heroTrack = document.getElementById('heroTrack');
  var heroSlides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var heroDotsBox = document.getElementById('heroDots');
  var heroIdx = 0, heroTimer = null;
  function showHero(i) {
    if (!heroSlides.length || !heroTrack) { return; }
    heroIdx = (i + heroSlides.length) % heroSlides.length;
    heroTrack.style.transform = 'translateX(' + (heroIdx * 100) + '%)';
    if (heroDotsBox) {
      Array.prototype.forEach.call(heroDotsBox.children, function (d, j) {
        d.classList.toggle('active', j === heroIdx);
        d.setAttribute('aria-selected', j === heroIdx ? 'true' : 'false');
      });
    }
  }
  function startHeroTimer() {
    stopHeroTimer();
    heroTimer = setInterval(function () { showHero(heroIdx + 1); }, 5000);
  }
  function stopHeroTimer() { if (heroTimer) { clearInterval(heroTimer); heroTimer = null; } }
  if (heroSlides.length && heroTrack && heroDotsBox) {
    heroSlides.forEach(function (s, j) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'hero-dot' + (j === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'الشريحة ' + (j + 1));
      d.addEventListener('click', function () { showHero(j); startHeroTimer(); });
      heroDotsBox.appendChild(d);
    });
    var heroPrev = document.getElementById('heroPrev');
    var heroNext = document.getElementById('heroNext');
    if (heroPrev) { heroPrev.addEventListener('click', function () { showHero(heroIdx - 1); startHeroTimer(); }); }
    if (heroNext) { heroNext.addEventListener('click', function () { showHero(heroIdx + 1); startHeroTimer(); }); }
    var heroSlider = document.getElementById('heroSlider');
    if (heroSlider) {
      heroSlider.addEventListener('mouseenter', stopHeroTimer);
      heroSlider.addEventListener('mouseleave', startHeroTimer);
    }
    showHero(0);
    startHeroTimer();
  }

  /* ---------- نموذج الاتصال (تجريبي) ---------- */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = document.getElementById('formSuccess');
      if (ok) { ok.classList.add('show'); }
      form.reset();
      if (ok && typeof ok.scrollIntoView === 'function') { ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  }
})();
