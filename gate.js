/* ========================================
   Main page (modayver.com): who Khalid is, and the ways into his pages.
   Runs before i18n.js: it adds this page's English text.
   ======================================== */
(function () {
  // Until 2026-12-30 modayver.com itself was the real-estate page: links to its parts still land there
  if (/^#(work|last|bizBaBlock|bizLead)$/.test(location.hash)) { location.replace('real-estate' + location.search + location.hash); return; }

  Object.assign(window.TRANSLATIONS_EN = window.TRANSLATIONS_EN || {}, {
    'gate.lead': 'The editor who gets your videos watched to the end.',
    'gate.ask': 'This page is only an introduction. All my work is on your page:',
    'gate.yt_t': 'Are you a YouTuber?',
    'gate.yt_d': 'My work for channels and how we work together<span class="gate-more">, all on your page.</span>',
    'gate.yt_s': 'Open the YouTubers page',
    'gate.biz_t': 'Do you own property?',
    'gate.biz_d': 'My real-estate work and how we work together<span class="gate-more">, all on your page.</span>',
    'gate.biz_s': 'Open the real-estate page',
    'gate.f_yt': 'YouTubers',
    'gate.paths_t': 'A YouTuber or a property owner?',
    'gate.r1_t': 'For YouTubers',
    'gate.paths_d': 'This is only a glimpse. Your page has all my work and how we work together.',
    'gate.r1_d': 'Editing that keeps the viewer from the first second to the end of your video.',
    'gate.r1_b': 'Motion graphics that explain the idea in seconds',
    'gate.r2_t': 'For real-estate owners',
    'gate.r2_d': 'Videos of your properties that bring you messages from serious buyers.',
    'gate.r2_a': 'You film, and I shape the idea and message of every clip',
    'gate.r2_b': 'The first version reaches you within 72 hours',
    'gate.r2_c': 'You approve the video before it goes out',
    'gate.ab1': 'I am Khalid Benlaifaoui, known as Modayver. A video editor, yes, but for me it is never just arranging scenes: I start from the idea, create the rhythm, and tell the story that words cannot.',
    'gate.ab2': 'I am not chasing numbers, I am chasing impact: a video that makes the viewer stop, feel, and engage.',
    'gate.f1_k': 'Full name',
    'gate.f1_v': 'Khalid Benlaifaoui',
    'gate.f2_k': 'Known as',
    'gate.f2_v': 'MODAYVER',
    'gate.f3_k': 'Experience',
    'gate.f3_v': 'More than 4 years and more than 400 videos',
    'gate.f4_k': 'I work with',
    'gate.f4_v': 'YouTube creators, and business owners, especially in the UAE and the Gulf',
    'gate.k1': 'Editing',
    'gate.k2': 'Motion graphics',
    'gate.k3': 'Sound design',
    'gate.ads_t': 'And ads I made',
    'gate.a1': 'Ad video',
    'gate.a2_n': 'Challenge of Kings',
    'gate.a2': 'Game ad',
    'gate.a3_n': 'A gaming PC store',
    'gate.a3': 'Store ad',
    'gate.a4_n': 'A trading course',
    'gate.a4': 'Course editing',
    'gate.cta_t': 'Have a video in mind?',
    'gate.cta_d': 'Send me your idea or your channel link, and I will get back to you as soon as I can.',
    'gate.wa': 'WhatsApp',
    'gate.tool': 'Need a contract between a client and a freelancer? The <a href="contract">Contract Maker</a> prepares it for you, whether you are the client or the freelancer, free and with no sign-up.'
  });

  // The phone menu closes when one of its links is pressed
  var menu = document.getElementById('mobileMenu');
  if (menu) menu.addEventListener('click', function (e) {
    if (e.target.closest('a') && menu.classList.contains('open') && window.toggleMobileMenu) toggleMobileMenu();
  });

  // The three numbers: each digit becomes a strip of digits that rolls to its place. The page's own scroll reveal (script.js)
  // sets .revealed on the card every time it comes back on screen, from above or from below, and the digits roll again. With reduced motion, or without this code, the plain numbers stay.
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The page opens out of the blur (gate.css): hold the first screen until the letters are ready, 0.7 s at most, then let it land
  if (!calm) {
    var root = document.documentElement, photo = document.querySelector('.gate-figure img'), opened = false;
    root.classList.add('gate-wait');
    var open = function () {
      if (opened) return;
      opened = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        root.classList.add('gate-in');
        root.classList.remove('gate-wait');
        setTimeout(function () { root.classList.remove('gate-in'); }, 3200);
      }); });
    };
    var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(open, open); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
    setTimeout(open, 700);
    // His photo never pops in late: its frame stays in the blur until the file is decoded
    if (photo && !photo.complete) {
      photo.parentNode.classList.add('is-late');
      var show = function () { photo.parentNode.classList.remove('is-late'); };
      photo.addEventListener('load', function () { photo.decode ? photo.decode().then(show, show) : show(); });
      photo.addEventListener('error', show);
    }
  }

  var bar = document.querySelector('.gate-stats');
  if (bar && !calm) {
    var strip = '';
    for (var s = 0; s < 20; s++) strip += '<i>' + (s % 10) + '</i>';
    [].forEach.call(bar.querySelectorAll('.gate-stat-n'), function (n) {
      var digits = n.getAttribute('data-n'), tail = n.querySelector('.gate-tail').textContent, reels = '';
      for (var i = 0; i < digits.length; i++) reels += '<span class="gate-digit"><span class="gate-reel" style="--d:' + digits.charAt(i) + ';--i:' + i + '">' + strip + '</span></span>';
      n.innerHTML = '<span class="gate-sr">' + digits + tail + '</span><span aria-hidden="true">' + reels + '<span class="gate-tail">' + tail + '</span></span>';
    });
    bar.classList.add('has-odo');
  }

  // The clips play only while they are on the screen; with reduced motion the still pictures stay
  if (calm) return;
  if (!('IntersectionObserver' in window)) return;
  var seen = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (e.isIntersecting) { var p = e.target.play(); if (p) p.catch(function () {}); }
      else e.target.pause();
    });
  }, { threshold: 0.25 });
  [].forEach.call(document.querySelectorAll('.gate-media video'), function (v) { v.muted = true; seen.observe(v); });
})();
