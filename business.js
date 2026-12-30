/* ========================================
   Sales page for business owners (modayver.com/business), and the same page
   for real estate (modayver.com/real-estate).
   Runs before i18n.js: it adds this page's English text, so the shared
   translations file stays untouched and the page can be removed by deleting
   its own files (business.html, real-estate.html, business-page.html,
   business.css, business.js).
   ======================================== */
(function () {
  var WA = 'https://wa.me/213775051301?text=';

  // real-estate.html is built from the same page and marks itself on <html> (see build_shells.py).
  // Only the lines in the real-estate block below differ; change anything else once and both follow.
  var REAL_ESTATE = document.documentElement.getAttribute('data-sector') === 'real-estate';
  var PAGE_NAME = REAL_ESTATE ? 'صفحة العقار' : 'صفحة أصحاب الأعمال';

  // Questions only the real-estate page asks (the AI-video one): shown there, removed from /business
  document.querySelectorAll('.biz-re-only').forEach(function (el) {
    if (REAL_ESTATE) el.hidden = false; else el.remove();
  });

  // What the visitor's WhatsApp message starts with
  var MSG_AR = {
    sample: 'هلا خالد، شفت صفحتك وأبي أجرّب أول فيديوهين.',
    talk: 'هلا خالد، شفت صفحتك وأبي أكلمك عن مشروعي.',
    p1: 'هلا خالد، أبي أسأل عن باقة البداية (4 فيديوهات في الشهر).',
    p2: 'هلا خالد، أبي أسأل عن الباقة المتوسطة (8 فيديوهات في الشهر).',
    p3: 'هلا خالد، أبي أسأل عن الباقة الكاملة (12 فيديو في الشهر).'
  };
  var MSG_EN = {
    sample: 'Hi Khalid, I saw your page and I would like to try the first two videos.',
    talk: 'Hi Khalid, I saw your page and I would like to tell you about my project.',
    p1: 'Hi Khalid, I would like to ask about the Starter package (4 videos a month).',
    p2: 'Hi Khalid, I would like to ask about the Medium package (8 videos a month).',
    p3: 'Hi Khalid, I would like to ask about the Full package (12 videos a month).'
  };

  if (REAL_ESTATE) {
    MSG_AR.talk = 'هلا خالد، شفت صفحتك وأبي أكلمك عن شغلي في العقار.';
    MSG_EN.talk = 'Hi Khalid, I saw your page and I would like to tell you about my real estate business.';
  }

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.setAttribute('href', WA + encodeURIComponent(MSG_AR[a.getAttribute('data-wa')]));
  });

  var en = window.TRANSLATIONS_EN = window.TRANSLATIONS_EN || {};
  Object.keys(MSG_EN).forEach(function (k) {
    en['biz.wa_' + k] = WA + encodeURIComponent(MSG_EN[k]);
  });

  Object.assign(en, {
    'biz.badge': 'For business owners, especially in the UAE and the Gulf',
    'biz.title': 'How many clients went to someone else this month?',
    'biz.desc': 'I help you get more messages from serious clients, <br class="biz-m">and all you have to do is film.',
    'biz.btn_sample': 'Try the first two videos',
    'biz.alt_btn': 'Leave your number and I will message you',
    'biz.btn_work': 'See my work',
    'biz.proof1': 'million views on my videos',
    'biz.proof2': 'videos delivered to channels',
    'biz.proof3': 'years working in video',

    'biz.pain_title': 'Why do sales slip away from you?',
    'biz.pain_sub': 'Your client looks you up before buying. If they find nothing new, they go to the one they see every day.',
    'biz.pain1_t': 'Clips waiting on your phone',
    'biz.pain1_d': 'You get excited and film, then the clips pile up because editing needs time you do not have. Every clip that never goes out is a sale you missed.',
    'biz.pain2_t': 'One week on, one month gone',
    'biz.pain2_d': 'Every time you stop posting, you start again from zero.',
    'biz.pain3_t': 'A good message nobody finishes',
    'biz.pain3_d': 'You have something worth saying, but viewers leave before they reach it.',
    'biz.pain4_t': 'An editor who became a new problem',
    'biz.pain4_d': 'Late delivery, daily follow-ups and endless changes. You wanted less work and got more.',

    'biz.sell': '<strong>Your customer buys from the one their eyes are used to seeing daily, and every appearance builds their trust in you even more.</strong><br>One video a month will not reach them.',
    'biz.ben_title': 'What do you and your customer gain?',
    'biz.ben1_t': 'You, the business owner',
    'biz.ben1_a': 'Your customers see you on social media every day, so when they are ready to buy, your name comes to mind first. In the market, whoever shows up more sells more.',
    'biz.ben1_b': 'The more you show up, the more serious people see you, and the messages come from people who want to buy, not just views.',
    'biz.ben1_c': 'No pressure from editing and endless tasks. Your mind is clear and your focus is on your customer, and that is what grows your sales.',
    'biz.ben2_t': 'Your customer, the buyer',
    'biz.ben2_a': 'Your message reaches them clear and well ordered, so they see what you sell as it really is before buying, whether it is a property, a product or a service.',
    'biz.ben2_b': 'Every second of the video is counted, so they understand what sets you apart in under a minute.',
    'biz.ben2_c': 'Every word is chosen so they feel you know your business, and they trust you before sending a message.',
    'biz.change_title': 'Your month once we start',
    'biz.change_sub': 'The same filming, in an order that keeps you present all month.',
    'biz.cal1': 'Without organization',
    'biz.cal1_f': '3 videos a month',
    'biz.cal1_r': 'Your client sees you less and forgets you',
    'biz.cal2': 'With organization',
    'biz.cal2_f': '8 videos a month',
    'biz.cal2_r': 'Your client sees you more and remembers you',
    'biz.week1': 'Week 1',
    'biz.week2': 'Week 2',
    'biz.week3': 'Week 3',
    'biz.week4': 'Week 4',
    'biz.week_none': 'None',
    'biz.cal_note': 'An illustration. We set the number of videos together.',

    'biz.steps_title': 'How we work together',
    'biz.steps_sub': 'Four clear steps, and you always know where we are.',
    'biz.step1_t': 'We define the result you want',
    'biz.step1_d': 'Before we start, I learn how many messages you want and from which clients, and together we choose the type of video that gets you there.',
    'biz.step2_t': 'You film and send it to me',
    'biz.step2_d': 'All the clips in one link, and beforehand I tell you how to film so you do not have to film again.',
    'biz.step3_t': 'I turn your footage into videos that make clients message you',
    'biz.step3_d': 'I pick the strongest opening and arrange your words. You get the first version within 72 hours and approve it before it goes out.',
    'biz.step4_t': 'We review the result and improve',
    'biz.step4_d': 'Every month we look at how many serious messages reached you and adjust the next videos accordingly.',

    'biz.proof_title': 'I have worked with channels followed by millions',
    'biz.proof_sub': 'The same experience, put into your videos so they reach your customers and sell.',
    'biz.ch1': '900K subscribers',
    'biz.ch2': '1.81M subscribers',
    'biz.ch3': '1.55M subscribers',
    'biz.work_title': 'Ads and videos for companies and projects',
    'biz.v1': 'Ad for Yango Play',
    'biz.v2': 'Trading course',
    'biz.v3': 'Ad for the game Tahaddi Al-Mulook',
    'biz.v4': 'Ad for a PC builds store',
    'biz.v5': 'Introduction video',

    'biz.pack_title': 'How many times a month do you want your client to see you?',
    'biz.pack_sub': 'Each package lasts one month.',
    'biz.pack_unit': 'short videos a month',
    'biz.pack_unit12': 'short videos a month',
    'biz.pack_btn': 'Ask about this package',
    'biz.p1_name': 'Starter',
    'biz.p1_d': 'One video a week. A light start to test the results.',
    'biz.p2_tag': 'My recommendation',
    'biz.p2_name': 'Medium',
    'biz.p2_d': 'Two videos a week. The balance between presence and budget.',
    'biz.p3_name': 'Full',
    'biz.p3_d': 'Three videos a week. For when you want to grow your business and stay ahead of your competitors.',

    'biz.try_tag': 'No commitment',
    'biz.try_title': 'Try before you decide',
    'biz.try_desc': 'The first two videos are a trial. If you like the work, we continue and agree on a price that includes them.',
    'biz.try_btn': 'Start the trial',
    'biz.try1': 'If you do not like the work, you pay nothing',
    'biz.try2': 'No talk of price or contracts before the two videos',
    'biz.try3': 'A set delivery date for every video',

    'biz.faq_title': 'Questions before we start',
    'biz.q1': 'Do I need a professional camera?',
    'biz.a1': 'No. A recent phone and good light are enough.',
    'biz.q2': 'Do you do the filming?',
    'biz.a2': 'No, the filming is on your side. I arrange the idea and message of every clip and shape them in an organized way that serves your sales.',
    'biz.q3': 'How do I send the clips?',
    'biz.a3': 'With a link, such as Google Drive. You do not need any special software.',
    'biz.q4': 'How many changes can I ask for?',
    'biz.a4': 'We set the number of revisions together before we start, so there are no surprises for either side.',
    'biz.q7': 'What does the work include?',
    'biz.a7': 'From the idea of the video until it reaches you ready to publish, and we focus on what brought results.',
    'biz.q5': 'How much does it cost?',
    'biz.a5': 'We agree on it after the first two videos, if you like the work. Until then you pay nothing.',
    'biz.q6': 'How do I pay?',
    'biz.a6': 'With a monthly invoice through PayPal, or another way we agree on.',

    'biz.lead_name': 'Your name',
    'biz.lead_name_ph': 'Type your name',
    'biz.lead_phone': 'WhatsApp number',
    'biz.lead_country': 'Country',
    'biz.lead_btn': 'Send my number',
    'biz.lead_note': 'Only I see your number, and I never share it.',
    'biz.lead_done_t': 'I have your number',
    'biz.lead_done_d': 'I will message you on WhatsApp soon.',
    'biz.alt': 'Or leave your number and I will message you',
    'biz.cta_title': 'The first step is one message',
    'biz.cta_sub': 'Leave your number here and I will message you on WhatsApp, or message me directly.',
    'biz.cta_btn': 'Talk to me on WhatsApp',
    'biz.cta_other': 'Other ways to reach me'
  });

  // The real-estate page: these lines replace the general ones. This runs before i18n.js
  // stores the Arabic, so switching language and back keeps them.
  if (REAL_ESTATE) {
    var RE_AR = {
      'biz.badge': 'للوسطاء والمستشارين العقاريين، وبالأخص في الإمارات والخليج',
      'biz.ben1_t': 'انت، اللي تبيع العقار',
      'biz.ben1_a': 'عميلك يشوفك كل يوم على السوشيال ميديا، فيوم يقرر يشتري عقار يجي اسمك في باله قبل غيرك. وفي سوق العقار، اللي يظهر أكثر يبيع أكثر.',
      'biz.ben1_b': 'كل ما زاد ظهورك، شافك ناس جادين أكثر. وتوصلك رسايل من ناس تبي تشتري عقار، مو بس مشاهدات.',
      'biz.ben1_c': 'ما تكون مضغوط بالمونتاج وكثرة المهام. بالك مرتاح وتركيزك كله على عميلك، وهذا اللي يقفل الصفقات.',
      'biz.ben2_a': 'رسالتك توصله مرتبة وواضحة، فيشوف العقار زي ما هو قبل لا يزوره.',
      'biz.ben2_b': 'كل ثانية في الفيديو محسوبة، فيفهم المكان والمميزات في أقل من دقيقة.',
      'biz.ben2_c': 'كل كلمة مختارة عشان يحس إنك فاهم السوق، فيثق فيك قبل لا يراسلك.',
      'biz.pain_title': 'ليش تضيع عليك الصفقات؟',
      'biz.pain_sub': 'عميلك يفتح حسابك قبل لا يحجز معاينة. إذا لقاه صور عقارات وبس، يروح للي يشوفه كل يوم.',
      'biz.pain1_d': 'تتحمس وتصوّر العقار، بس المونتاج ياخذ وقت وانت مشغول بالمعاينات، فتظل المقاطع مكانها. وكل مقطع ما نزل، فرصة بيع راحت عليك.',
      'biz.pain2_d': 'إعلانك يمر على الناس وما أحد يتصل، لأنهم ما يعرفونك. وكل ما وقفت عن النشر، ترجع تبدأ من الصفر.',
      'biz.q8': 'ليش ما أسوي الفيديو بالذكاء الاصطناعي من الصور؟',
      'biz.a8': 'تقدر، بس المشتري يبي يشوف العقار زي ما هو، ويشوفك انت. المقطع الحقيقي بصوتك يخليه يثق فيك قبل لا يراسلك.',
      'biz.pain3_d': 'كلامك زين، بس المشاهد يطلع من الفيديو قبل لا يوصل لأقوى ميزة في العقار.',
      'biz.step1_d': 'قبل لا نبدأ، أفهم أي عقار تبي تبيعه أول، وكم رسالة تبي توصلك ومن أي مشترين، ونختار مع بعض نوع الفيديو اللي يوصلك لها.',
      'biz.step2_d': 'كل المقاطع برابط واحد، وأرسل لك قبلها شو تقول وكيف تصوّر، عشان ما تعيد التصوير.',
      'biz.step3_d': 'أبدأ بأقوى لقطة في العقار، وأرتب كلامك، وأحط في كل فيديو كلمة يرسلها لك المهتم، فتعرف مين الجاد. توصلك أول نسخة خلال 72 ساعة، وتوافق عليها قبل النشر.',
      'biz.proof_sub': 'نفس الخبرة اللي اشتغلت فيها معهم، أحطها في فيديوهات عقاراتك عشان توصل لعميلك وتبيع.'
    };
    Object.keys(RE_AR).forEach(function (k) {
      var el = document.querySelector('[data-i18n="' + k + '"]');
      if (el) el.innerHTML = RE_AR[k];
    });
    Object.assign(en, {
      'biz.badge': 'For real estate agents and consultants, especially in the UAE and the Gulf',
      'biz.ben1_t': 'You, the one selling the property',
      'biz.ben1_a': 'Your customer sees you every day on social media, so the day they decide to buy a property, your name comes to mind before anyone else. In real estate, whoever shows up more sells more.',
      'biz.ben1_b': 'The more you show up, the more serious people see you. You get messages from people who want to buy a property, not just views.',
      'biz.ben1_c': 'No pressure from editing and endless tasks. Your mind is clear and your focus is on your customer, and that is what closes deals.',
      'biz.ben2_a': 'Your message reaches them clear and well ordered, so they see the property as it really is before visiting.',
      'biz.ben2_b': 'Every second of the video is counted, so they understand the location and features in under a minute.',
      'biz.ben2_c': 'Every word is chosen so they feel you know the market, and they trust you before sending a message.',
      'biz.pain_title': 'Why do deals slip away from you?',
      'biz.pain_sub': 'Your customer opens your account before booking a viewing. If all they find is property photos, they go to the one they see every day.',
      'biz.pain1_d': 'You get excited and film the property, but editing takes time and you are busy with viewings, so the clips stay where they are. Every clip that never goes out is a sale you lost.',
      'biz.pain2_d': 'People scroll past your listing and nobody calls, because they do not know you. And every time you stop posting, you start again from zero.',
      'biz.q8': 'Why not make the video with AI from photos?',
      'biz.a8': 'You can, but the buyer wants to see the property as it really is, and to see you. A real clip with your voice makes them trust you before they message you.',
      'biz.pain3_d': 'What you say is good, but the viewer leaves before reaching the best feature of the property.',
      'biz.step1_d': 'Before we start, I learn which property you want to sell first, how many messages you want and from which buyers, and we choose together the type of video that gets you there.',
      'biz.step2_d': 'All the clips in one link, and beforehand I send you what to say and how to film, so you do not have to film again.',
      'biz.step3_d': 'I open with the strongest shot of the property, arrange what you say, and put a keyword in every video for interested buyers to send you, so you know who is serious. Your first version reaches you within 72 hours, and you approve it before it goes out.',
      'biz.proof_sub': 'The same experience, put into your property videos so they reach your customers and sell.'
    });
    var buyerTitle = document.querySelector('[data-i18n="biz.ben2_t"]');
    var buyerIcon = buyerTitle && buyerTitle.parentNode.querySelector('.service-badge svg');
    if (buyerIcon) buyerIcon.innerHTML = '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>';
  }

  Object.assign(en, {
    'biz.ba_title': 'See the difference for yourself',
    'biz.ba_sub': 'The same clip, before and after. Switch between them and hear the difference.',
    'biz.ba_before': 'Before',
    'biz.ba_after': 'After',
    'biz.ba_together': 'Together',
    'biz.ba_sfx': '🔊 Sound design',
    'biz.ba_seek': 'Video position',
    'biz.ba_toggle': 'Play or pause',
    'biz.me_name': 'Khalid',
    'biz.me_line': 'Let me translate your message for your customer.',
    'biz.ba_mute': 'Mute',
    'biz.ba_vol': 'Volume',
    'biz.ba_full': 'Enlarge video'
  });

  // Before and after, as one merge: each set is ONE silent video holding the three versions side by side,
  // and three sound files. A button moves the picture and swaps the sound, so the time never changes and
  // nothing reloads. The three versions of a set must have the same cuts and length.
  (function () {
    var first = document.querySelector('.biz-ba');
    if (!first) return;
    // The players' size comes from the screen height measured once, when the page opens (see .biz-ba-frame in business.css). It is
    // measured again only when the width changes (the phone turned, or a computer window got wider or narrower), never when only the
    // height does: that is the browser's bars folding away while he scrolls, and the frames must not grow and shrink with them.
    var lockedWidth = 0;
    var lockHeight = function () {
      if (window.innerWidth === lockedWidth) return;
      lockedWidth = window.innerWidth;
      document.documentElement.style.setProperty('--ba-vh', (window.innerHeight / 100).toFixed(2) + 'px');
    };
    lockHeight();
    window.addEventListener('resize', lockHeight);

    var PANE = { before: 0, after: 1, together: 2, sfx: 1 };
    var SFX = { villa: 1, offplan: 1, zagros: 1, realty: 1, dubai: 1 };     // sets with a sound-design-only file «<set>-sfx.m4a»
    // Raise this number whenever a video or sound file is replaced under the same name, so no browser
    // mixes pieces of the old file it kept with the new one (that leaves the player loading forever)
    var V = '?v=5';
    // HIS REPORT 2026-12-07: «لمّا نضغط على sound design كأنه يجي بطء… يقعد يلف ويدور». Pressing play fetched four whole sound files (6 to 8 MB) next to
    // the video, so the picture starved and a tab stayed silent until its whole file was in. Now the sound comes in 8-second pieces and
    // every piece holds ALL the versions, so whatever tab is pressed is already there. Made by sound_pieces.py: run it when a sound
    // changes, paste its two lines here and raise SV.
    var SV = '?s=1', PIECE = 8, PIECE_PAD = 0.1, PIECE_FADE = 0.012;
    var PIECE_MODES = ['before', 'after', 'together', 'sfx'];
    var PIECES = {"talk": 6, "realty": 7, "villa": 9, "offplan": 14, "zagros": 17, "dubai": 13};
    var LENGTH = {"talk": 43.133, "realty": 48.792, "villa": 64.3, "offplan": 106.433, "zagros": 128.933, "dubai": 96.4};     // seconds: the time bar knows the whole length before the full file is in
    var SMALL = {"talk": 9.7, "realty": 10.9, "villa": 14.5, "offplan": 23.9, "zagros": 29.1, "dubai": 21.7};     // megabytes of <set>-sm.mp4
    // A few hundred bytes of each cover, inside the page: the frame is never empty while the real picture is on its way
    var TINY = {"talk": "UklGRlABAABXRUJQVlA4IEQBAAAwBwCdASowABwAPxF0s1GsJqSisBqoAYAiCWwAnTLQEAEFwC1e60WMss0i1d6fiiC09vXCQkrQFTO1gmQ6w2fPZAAA2mhnQULt8Ey+LWBt+1oB82SvEtwy0kJc7BYXiKKV4IBOvQ6Z7P+Oo+LM/H0x/RHTgosmzvW30pUQcsCjmM/eOVF08q9ObYLhbzACxJRs4zJuEnsZfcneR0rY93qOFathxxHYmHb7683/qHYzruq+SFQNzqheKtOLwqPJG0a88xUtlsRDwmB/lFZdvs9C6sJZ1wztprR+ABTfLcOOGy9sNWGvCstteH3QhRJbXNMh0AQYBID3C9c+LSvnn5oIasO/prHfIVPRXg9jniLGyKGFJ8YAy3OqqleJnAirmoCdpDeNCQKX5i+0mb2ZGgxJmQnbTdYTp8tEDbYvywXpZegAAAA=", "realty": "UklGRmYBAABXRUJQVlA4IFoBAAAwCACdASowABwAPxF2tFKsJyUiqrgMAYAiCWQAvgOzP1Ps+tY4f9hJURjW1PmvWZgmzIr8m5blf7JCPidoq9Lg1a9frdHm3sDoAAD+T6kTWzHqi+71qpSfVWgsvv1iu3GRdt+2/UBVUBLa1IjdWBVyXD4V2pzDkrjxbTI+hFKxEpltfcaJddqFhfYP7ygclFKnuU/z79wbJ7KqVZ3GUFg3g1Y74f1naXOmwKw1CwVdTvU/+4HJMhsgvzVwIIgRIk7tzaYt84SAhi3pQx01NIUqXldASXA/lBCLFI7FDZvW7oKMSQNmqcLTMsQ+KTLl+McmDJ7ropeh/2ykHM9wDt5v439MWymBUDpE3DOELuGcMTNl7OQkt7Wf2h1EQm3J4DldNbFnfE3JlHPcLnS2Yy52jaO3JP1ZrMEUrNqd7n/36g55rywob+8LdSZhOIrMaKvaDXmMumGXZhAA", "villa": "UklGRlIBAABXRUJQVlA4IEYBAACQBwCdASowABwAPxF+tVOsKCUiqqgBgCIJaACpJ3LpGFARuzNUVVwK4xiMQpRoHYP3vp6h884J/YiXgBKG9XfMUOcaNRAA/sFJUx98lhhglHY5KBqNUWKpVtcBhdBWuZLvn+4ODR7nNEAmjlLjFYE5z3X6S9CU+M4KiFXA4znx79ZDzfPgV4XjxuUlqfR/3chA1krF54EVy7nznRSM6O9njnDJi0uTWO8GLHod5GF2CE4Uy1hM0RFJgjjktkqMH8/Tmhqtmbgzs2DhiXmOX3i5M6OVnWHnAUnJVNGXLrzpKoKz73V8BoXTUTjejqGZ7g8Z6R4jV18d98EjmlFHsQ9RFYNPlFbxf2QOremsXgWqlw1MCzXRjemxu3EI3J/YI6oxN+BYtYxaejEbHaZx/FPp4naOUBSOKS08UnombVQqiU93aZRkAA==", "offplan": "UklGRiYBAABXRUJQVlA4IBoBAABQBgCdASowABwAPxFyrlCsJqQisBVdUYAiCWIAt7wJ7lw+quMCdc7oG4S/MzltDBKsMn0nREExFH+sAAD+xwArO/v/T1bHVVQ97s8Q0JQ4RZVLnzk2gaQbSY5opLn/kXX+CLX9FVX+vWniEUysECPV8qWfIDPw2JzJaaQxfhdelLp/bno98B305zQxPoXf45qJivn6dE27Rk+AjyATH2e5RXQId0cFsNVJyN366DqlnFuWygPJ11Q5kl1vL14Z2ofyODrvJPk4tD/8oiYJMAI1r4Z5wHo3jxRzxr1JbbT4AgOVPdvvLPBzVhJdgW2HSTHOtCuRsiY7mVtzX2XKv9pDiHjSfM6YTrf95pR+clfeD7crhKkKNc8AAAA=", "zagros": "UklGRooBAABXRUJQVlA4IH4BAACQBwCdASowABwAPxF+s1QsKCQjJWzJgCIJZACuT4qGeZ6+siw/JDF/MXBngfhu6K+eVYQ4W4oswzOwuvXZTH1hr5O3mAAA/SJ/ysIMz3S+MHK5dHacr5E33LHsi4n05uzcwfe3V4aCjETnQCMmEomb1HB2VsiuSIN0Tp6UT2fAX9lWHIdsG9MFwzeX0xO6PicJmis73ytfa/4s0Pu7Z333M8nw3k2mtJpq1buJ/wttWEJBhc8JVIVF7NkEAwBs8Vbbfdf+PNDVOAKDLWBtrhmj4c9dYYbr90tc1VSMCeBGdiXLvaLiFsGH11zNYHObtsxZHBFo0KddS6vzt5THey3MTZ4htlH5iDmhETpQ5FsG7P5EePo/KKAP9jO9V5YHFlfWGi9ToQxIt1WlNLdV884l+XGQvodv926pp8ba64wus5m0GClawrrmZMDEtB6TZ/ule5ZrjuiUeEb0+bho5XqxXv1x/nAR9waHjf6rwAnyF4H5IcYaRVj3NSI4aAAA", "dubai": "UklGRpQBAABXRUJQVlA4IIgBAACQCACdASowABwAPxF0sFGsJqSisBqoAYAiCUAYOl5HNW45lVVxjrsDOXTwEvHCn8ETg+e2IQU34nsHzwr8xa1SfopT9Bm9mySxRY78AAD+5zwE+eYkrrakPTs9gJAl3yT/mYGBzslyUI6SDXqYbQgHJCcW05KJlJpMTZRnwrkEH9z6sjcJomsMySS65lCitt0gZBLz2mo0s8pYWTwF0jjYCvVIKGV+y6Y5uIAs2OcFkTpved4nQYJI1NVG4H33BiNe3acWCn8yD0nsu3RRgl4QXu96aZcihy+YTA7zGXW22SkQsihp1ZFHX3TebfdfQOhmLF8njQ+FFFj5F4pfGqjBAXt/oVBVudMTUJtXFYAv/u+0JDQTLJ5n6+uYF2O5K6Z9bsK5K79pTE9nqHaXJFeG9hXplxrypgGqybIn125qWZLiq3F7b8ravYX14sAdfjb7BIMNUSwI7ju/Ukd5ieQ1yQhAt3gVrjE4I6wj5wEcr/9e9tSRbwnf6QHKqdpKUXqAUyf+iM6AAA=="};

    var second = first.cloneNode(true);
    second.setAttribute('data-set', 'realty');
    // Each page leads with its own video
    if (REAL_ESTATE) first.parentNode.insertBefore(second, first); else first.parentNode.appendChild(second);
    // 2026-11-25, his words: «حطهم في الأعمال وفي العقار»: the villa tour is the third set on both pages, right after the page's own video
    var third = first.cloneNode(true);
    third.setAttribute('data-set', 'villa');
    var lead = REAL_ESTATE ? second : first;
    lead.parentNode.insertBefore(third, lead.nextSibling);
    // 2026-11-27, his words «ارفعها على الموقع، الفيديوهين اللي منتجناهم»: the off-plan tower («الفيديو الثاني») is the fourth set on both pages,
    // right after the villa, so the two real-estate tours stand together
    var fourth = first.cloneNode(true);
    fourth.setAttribute('data-set', 'offplan');
    third.parentNode.insertBefore(fourth, third.nextSibling);
    // 2026-12-01, his words «حطّه في مكان الفيديو الخاص فيّ… شيله من الreal estate بس لا تشيله من الbusiness… يبيّن أول ما يدخل الزائر», then with a
    // picture of his own talking-head set: on /real-estate HIS OWN set («talk») gives its place to the Zagros Towers reel, which leads the page:
    // zagros, realty, villa, offplan. /business keeps talk, villa, offplan, realty.
    if (REAL_ESTATE) { first.setAttribute('data-set', 'zagros'); first.parentNode.insertBefore(first, second); }
    // Then, with a picture of the grid and a red line across the top row: «الفيديو هذا خلّيه جنب الفيديو اللي سويناه الأخير، خليهم في زوج في القائمة في الفوق»:
    // the video he pointed at («1,250,000», the Sudanese presenter) is the set «offplan»; the English-speaking man is the set «realty»
    // (I had the two names mixed up twice). On /real-estate the two swap places: zagros + offplan on top, then villa + realty.
    if (REAL_ESTATE) { second.parentNode.insertBefore(fourth, second); second.parentNode.appendChild(second); }
    first.parentNode.classList.add('has-4');
    // 2026-12-07, his words «بدي إياك ترفع هذا الفيديو على الموقع»: the Dubai South reel (the presenter in the dark suit) is the fifth set on /real-estate.
    // His top pair stays; the new one opens the second row and the last one sits centred under the two pairs.
    if (REAL_ESTATE) {
      var fifth = first.cloneNode(true);
      fifth.setAttribute('data-set', 'dubai');
      // Later the same day, with a picture of zagros and dubai: «خلي الفيديوهين هذولي هُم في أول القائمة، واحد يمين وواحد يسار».
      // So the top pair is zagros + dubai, then offplan + villa, then realty.
      first.parentNode.insertBefore(fifth, first.nextSibling);
      third.parentNode.insertBefore(fourth, third);
      first.parentNode.classList.add('has-5');
    }

    var players = [];
    // HIS ASK 2026-11-26: «الفيديو حمّل، مش لمّا تضغط عليه يقعد يحمّل», and 2026-12-30: «لما يضغط عليها شخص أول مرة تقعد تدور، زي أنه الإنترنت بطيء».
    // Once the page has shown, every player gets two small files ready, in the order they stand on the page: its first seconds of picture
    // (<set>-i.mp4, about 800 KB, kept whole in memory) and its first piece of sound. A press starts from memory; the full file loads behind
    // it and takes over unseen (see handOver). No big file is touched before a press.
    var nextTimer = 0;
    var readyNext = function () {
      clearTimeout(nextTimer);
      nextTimer = setTimeout(function () {
        if (!active) return;
        if (players.some(function (p) { return p.holds(); })) return;     // the pressed player comes first
        var busyOne = players.filter(function (p) { return p.playing(); })[0];
        if (busyOne && lineSpeed() < 30 && !busyOne.easy()) return;
        // One sound and one start at a time, side by side
        var next = function (lacks, busy, fetchIt) {
          if (players.some(function (p) { return p[busy](); })) return;
          for (var i = 0; i < players.length; i++) if (players[i][lacks]()) { players[i][fetchIt](); return; }
        };
        next('lacksSound', 'soundBusy', 'restSounds');
        next('lacksIntro', 'introBusy', 'fetchIntro');
      }, 80);
    };
    var ctx = null, master = null;
    var volume = 1, muted = false;
    // One volume for the whole page; squared, because hearing is not linear
    var applyVolume = function () {
      if (master) master.gain.setTargetAtTime(muted ? 0 : volume * volume, ctx.currentTime, 0.01);
      document.querySelectorAll('.biz-ba-vol').forEach(function (v) {
        v.value = Math.round(volume * 100);
        v.style.setProperty('--p', (muted ? 0 : volume * 100) + '%');
      });
      document.querySelectorAll('.biz-ba-mute').forEach(function (m) { m.classList.toggle('is-off', muted || volume === 0); });
    };
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pressedAny = false;
    var IOS = /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    // HIS REPORT 2026-11-25: «الفيديوهات تطوّل لين تشتغل، تقعد دور». Three players fetched three heavy videos and nine
    // sound files at once, so the one the visitor pressed got a third of the line, and the lightest file still needed 5 Mbps.
    // Now ONE player uses the line at a time, the file is chosen by the speed measured on the first sound file, and a
    // small file (-sm, about 1.8 Mbps) starts at once on slow lines.
    // MEASURED 2026-12-30: the site's host answers some connections at 5 MB/s and others, from the same place in the same minute, at 80 KB/s,
    // about one in two. A browser keeps ONE connection per site, so a visitor who drew the slow one saw every video spin. A request without
    // cookies travels on a second connection of its own. Both are measured first, and what this script fetches takes the faster one.
    // a = the browser's own connection (the <video> tag can only use this one), b = the second. In Mbps, 0 = not measured.
    var line = { a: 0, b: 0, asked: null };
    var CRED = { a: 'same-origin', b: 'omit' };
    var SLOW = 3;
    var measure = function (key) {
      var stopper = window.AbortController ? new AbortController() : null;
      var got = 0, head = 0, t0 = performance.now(), t1 = 0;
      var limit = setTimeout(function () { if (stopper) stopper.abort(); }, 1450);     // just before askLine answers: the line is free for the real files then
      var note = function () {
        var ms = performance.now() - (t1 || t0);
        line[key] = Math.max(0.1, (t1 ? got - head : 0) * 8 / Math.max(5, ms) / 1000);
      };
      var url = './assets/compare/' + first.getAttribute('data-set') + '-i.mp4' + V + '&line=' + key;
      return fetch(url, { credentials: CRED[key], cache: 'no-store', headers: { Range: 'bytes=0-249999' }, signal: stopper ? stopper.signal : undefined })
        .then(function (r) {
          if (!r.ok) throw new Error('line ' + r.status);
          if (!r.body || !r.body.getReader) return r.arrayBuffer().then(function (d) { got = d.byteLength; t1 = t0; note(); });
          var reader = r.body.getReader();
          return (function pump() {
            return reader.read().then(function (x) {
              if (x.done) { note(); return; }
              got += x.value.length;
              if (!t1) { t1 = performance.now(); head = got; } else if (performance.now() - t1 > 250) note();
              return pump();
            });
          })();
        })
        .then(function () {
          // The browser's own stamps: a busy page reads the pieces late, and a slow line then looks fast
          try {
            var seen = performance.getEntriesByName(new URL(url, location.href).href).pop();
            if (seen && seen.responseStart && seen.responseEnd > seen.responseStart) line[key] = Math.max(0.1, got * 8 / Math.max(10, seen.responseEnd - seen.responseStart) / 1000);
          } catch (e) {}
        })
        .catch(note)
        .then(function () { clearTimeout(limit); });
    };
    // Answers as soon as one connection has proved good, or after a second and a half with what is known by then
    var askLine = function () {
      if (!line.asked) line.asked = new Promise(function (done) {
        var left = 2, one = function (key) { measure(key).then(function () { if (--left === 0 || line[key] >= SLOW) done(); }); };
        one('a'); one('b');
        setTimeout(function () { line.a = line.a || 0.1; line.b = line.b || 0.1; done(); }, 1500);
      });
      return line.asked;
    };
    var lineSpeed = function () { return line.a; };
    var bestLine = function () { return line.b > line.a * 1.5 ? 'b' : 'a'; };
    // Both slow: picture on one, sound on the other, so neither waits for the other
    var lineFor = function (kind) { return line.a < SLOW && line.b < SLOW ? (kind === 'sound' ? 'b' : 'a') : bestLine(); };
    var download = function (url, signal, kind) {
      return askLine().then(function () {
        var key = lineFor(kind);
        return fetch(url, { credentials: CRED[key], signal: signal }).then(function (r) {
          if (!r.ok) throw new Error(kind + ' ' + r.status);
          return r.arrayBuffer();
        }).then(function (data) {
          // The line changes while he is on the page: every piece that really came over it corrects the measure
          try {
            var seen = performance.getEntriesByName(new URL(url, location.href).href).pop();
            // From the request, not from the first byte: a browser holds back the first bytes of an unnamed file type, and slow then looks fast
            if (data.byteLength > 150000 && seen && seen.transferSize > 0 && seen.requestStart) {
              line[key] = line[key] * 0.5 + 0.5 * Math.max(0.1, data.byteLength * 8 / Math.max(20, seen.responseEnd - seen.requestStart - 60) / 1000);
            }
          } catch (e) {}
          return data;
        });
      });
    };
    // The players sit right under the first screen, so nothing heavy is fetched while the page opens:
    // sound and video get ready at the visitor's first touch, scroll or move. A visitor who leaves at once downloads no video.
    var active = false, waiting = [];
    // 2026-12-01, his words: «لما أدخل الموقع أول مرة… ما فيش فيديوهات طالعة، تجلس وقت حتى تطلع». The video downloads started at the first
    // scroll and took the whole line from the players' still pictures, so on a phone he saw empty dark frames. Now the pictures come
    // first: the video downloads wait until every player's picture is in (or 4 seconds, whatever comes first).
    var coversIn = [];
    var WAKE = ['scroll', 'wheel', 'pointerdown', 'pointermove', 'touchstart', 'keydown'];
    var wake = function () {
      if (active) return;
      active = true;
      WAKE.forEach(function (n) { window.removeEventListener(n, wake, true); });
      Promise.all(coversIn).then(function () { askLine(); waiting.splice(0).forEach(function (f) { f(); }); });
    };
    WAKE.forEach(function (n) { window.addEventListener(n, wake, { capture: true, passive: true }); });
    // ... and by itself a moment after the page has finished showing, so the videos are ready before anyone presses them
    var wakeSoon = function () { setTimeout(wake, 1200); };
    if (document.readyState === 'complete') wakeSoon(); else window.addEventListener('load', wakeSoon);
    var whenActive = function (f) {
      waiting.push(f);
      if (active) Promise.all(coversIn).then(function () { waiting.splice(0).forEach(function (g) { g(); }); });
    };
    // iPhones silence web sound when the ring switch is off, unless a normal audio element is playing
    var keepAwake = new Audio('data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/83DAAAAAAAAAAAAASW5mbwAAAA8AAAAWAAAHcgAiIiIiLS0tLS04ODg4QkJCQkJNTU1NV1dXV1diYmJibGxsbGx3d3d3gYGBgYGMjIyMlpaWlpahoaGhoaurq6u2tra2tsDAwMDLy8vLy9XV1dXg4ODg4Orq6ur19fX19f////8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAQvAAAAAAAAB3I/0pgYAAAAAAAAAAAAAAAAAP/zMMQAAAADSAAAAABMQU1FVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsRBAAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEgwAAA0gAAAAAVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MyxL0AAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsS9AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEvgAAA0gAAAAAVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MyxL0AAANIAAAAAFVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsS9AAADSAAAAABVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEvgAAA0gAAAAAVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEvgAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV');
    keepAwake.loop = true;
    var audioContext = function () {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = muted ? 0 : volume * volume;
        master.connect(ctx.destination);
      }
      if (ctx.state !== 'running') ctx.resume();
      return ctx;
    };
    var clock = function (s) {
      s = Math.max(0, Math.floor(s || 0));
      return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    };

    // ?debug=1 shows, at the bottom of the screen, what each player is doing. 2026-12-01: a player stayed at 0:00 on his iPhone, and a
    // phone cannot be looked into from the computer; a screenshot of this panel tells what happened. Nobody sees it without the word.
    var DEBUG = /[?&]debug=1/.test(location.search), debugRows = [];
    if (DEBUG) {
      var debugBox = document.createElement('pre');
      debugBox.style.cssText = 'position:fixed;left:4px;right:4px;bottom:4px;z-index:99999;margin:0;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.85);color:#7CFC9A;font:11px/1.4 monospace;direction:ltr;text-align:left;white-space:pre-wrap;pointer-events:none';
      document.body.appendChild(debugBox);
      setInterval(function () {
        var shown = Array.prototype.filter.call(document.querySelectorAll('.biz-ba-cover'), function (c) { return c.complete && c.naturalWidth; }).length;
        debugBox.textContent = 'line ' + line.a.toFixed(1) + ' / ' + line.b.toFixed(1) + 'Mbps' + ' | pictures ' + shown + '/4 | active ' + active +
          ' | ' + navigator.userAgent.replace(/^.*?\(([^;)]*).*?(CriOS|FxiOS|Instagram|Version)\/?([\d.]*).*$/, '$1 $2 $3') + '\n' + debugRows.map(function (f) { return f(); }).join('\n');
      }, 500);
    }

    Array.prototype.slice.call(first.parentNode.querySelectorAll('.biz-ba')).forEach(function (ba) {
      var set = ba.getAttribute('data-set');
      // 2026-12-01, his words: «لكل فيديو مسويينه إحنا نضيف له sound design، يعني زي النسخة يقدر يسمع بس الsound design… في خانة معًا، بعد، وقبل… أو emoji صوت».
      // The sets that have a sound-design-only file (his Premiere sequence with the speech muted) get a FOURTH button: the picture of «بعد»,
      // the sound design alone. This player's own list of versions, so the other sets keep three.
      var MODES = SFX[set] ? ['before', 'after', 'together', 'sfx'] : ['before', 'after', 'together'];
      if (SFX[set]) {
        var sfxTab = document.createElement('button');
        sfxTab.type = 'button';
        sfxTab.className = 'biz-ba-tab biz-ba-tab-sfx';
        sfxTab.setAttribute('data-ba', 'sfx');
        sfxTab.setAttribute('aria-pressed', 'false');
        sfxTab.setAttribute('data-i18n', 'biz.ba_sfx');
        sfxTab.textContent = (document.documentElement.lang || 'ar').indexOf('en') === 0 ? '🔊 Sound design' : '🔊 ساوند ديزاين';
        ba.querySelector('.biz-ba-tabs').appendChild(sfxTab);
        ba.classList.add('has-sfx');
        // Same day: he asked for the two-screen picture with «Sound Design» written on it, then took my suggestion instead («نسوي هذا الشيء أظن أنه
        // كويس»): the picture of «بعد» stays full, and a small «Sound Design» mark in the style of the «After» mark sits over it, with sound
        // bars that move while it plays.
        var sfxMark = document.createElement('div');
        sfxMark.className = 'biz-ba-sfxmark';
        sfxMark.setAttribute('aria-hidden', 'true');
        sfxMark.innerHTML = '<span class="biz-ba-eq"><i></i><i></i><i></i><i></i></span>Sound Design';
        ba.querySelector('.biz-ba-frame').insertBefore(sfxMark, ba.querySelector('.biz-ba-play'));
      }
      var base = './assets/compare/' + set;
      var frame = ba.querySelector('.biz-ba-frame');
      // Two picture elements in the same place: «mainEl» plays the full file, «introEl» the first seconds that wait in memory.
      // «video» is the one on screen now, and it is the clock for the sound and the time bar.
      var mainEl = ba.querySelector('.biz-ba-video');
      var introEl = mainEl.cloneNode(false);
      introEl.classList.add('is-behind');
      mainEl.parentNode.insertBefore(introEl, mainEl);
      var video = mainEl;
      var show = function (el) {
        video = el;
        introEl.classList.toggle('is-behind', el !== introEl);
        mainEl.classList.toggle('is-behind', el !== mainEl);
      };
      // Listens to the one on screen only
      var on = function (type, f) {
        [mainEl, introEl].forEach(function (el) { el.addEventListener(type, function (e) { if (el === video) f(e); }); });
      };
      var length = function () { return mainEl.duration || LENGTH[set] || 0; };
      var seek = ba.querySelector('.biz-ba-seek');
      var time = ba.querySelector('.biz-ba-time');
      var tabs = ba.querySelectorAll('.biz-ba-tab');
      var flash = ba.querySelector('.biz-ba-flash');
      var pulseSign = ba.querySelector('.biz-ba-pulse');
      var PLAY_SIGN = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>';
      var PAUSE_SIGN = '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
      var pulse = function (playing) {
        if (!pulseSign.animate) return;
        pulseSign.innerHTML = playing ? PLAY_SIGN : PAUSE_SIGN;
        pulseSign.animate([
          { opacity: 0, transform: 'translate(-50%, -50%) scale(.7)' },
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.25 },
          { opacity: 0, transform: 'translate(-50%, -50%) scale(1.25)' }
        ], { duration: 650, easing: 'ease-out' });
      };
      var leftPlaying = false;     // it was playing when it left the screen
      var playPause = function () {
        leftPlaying = false;
        // While it only warms up (iPhones), it counts as paused: the first tap must start it, not stop it
        var resume = !wanted || (video.paused && !starting);
        if (resume) start(); else stopIt();
        pulse(resume);
      };
      var pill = ba.querySelector('.biz-ba-pill');
      // HIS RULE 2026-11-12: lead the visitor through the three versions. From «معا» the «بعد» button shakes until it is pressed,
      // then «قبل» shakes until it is pressed; whichever is still unseen comes next, so each visitor sees all three.
      var GUIDE = SFX[set] ? ['after', 'before', 'sfx'] : ['after', 'before'];
      var seenModes = { together: true };
      var guideTimer = 0, inView = false;
      var guideTarget = function () {
        for (var i = 0; i < GUIDE.length; i++) if (!seenModes[GUIDE[i]]) return ba.querySelector('.biz-ba-tab[data-ba="' + GUIDE[i] + '"]');
        return null;
      };
      var shakeOne = function (tab) {
        if (calm || !tab || !tab.animate || tab.classList.contains('is-on')) return;
        var grow = [1, 1.08, 1.08, 1.05, 1.02, 1];
        tab.animate([0, -5, 5, -3, 3, 0].map(function (x, i) { return { transform: 'translateX(' + x + 'px) scale(' + grow[i] + ')' }; }), { duration: 560, easing: 'ease-in-out' });
        var color = getComputedStyle(tab).color;
        tab.animate([
          { backgroundColor: 'rgba(61, 126, 224, 0)', color: color },
          { backgroundColor: 'rgba(61, 126, 224, 1)', color: '#fff', offset: 0.35 },
          { backgroundColor: 'rgba(61, 126, 224, 0)', color: color }
        ], { duration: 760, easing: 'ease-out' });
      };
      var guide = function (delay) {
        clearTimeout(guideTimer);
        if (!guideTarget()) return;
        guideTimer = setTimeout(function loop() {
          var target = guideTarget();
          if (!target) return;
          if (inView && !document.hidden) shakeOne(target);
          guideTimer = setTimeout(loop, 3200);
        }, delay);
      };
      // Pressing play shakes the three buttons for a moment, so nobody misses them
      var shakeTabs = function (always) {
        var bar = ba.querySelector('.biz-ba-tabs');
        if (calm) return;
        if (guideTarget()) { guide(150); return; }     // still guiding: only the next button to press shakes
        if ((pressedAny && always !== true) || !bar.animate) return;
        var base = ba.classList.contains('is-full') ? 'translateX(-50%) ' : '';
        bar.animate([0, -5, 5, -3, 3, 0].map(function (x) { return { transform: base + 'translateX(' + x + 'px)' }; }), { duration: 460, easing: 'ease-in-out' });
        tabs.forEach(function (tab, i) {
          if (tab.classList.contains('is-on')) return;
          var color = getComputedStyle(tab).color;
          tab.animate([
            { backgroundColor: 'rgba(61, 126, 224, 0)', color: color },
            { backgroundColor: 'rgba(61, 126, 224, 1)', color: '#fff', offset: 0.35 },
            { backgroundColor: 'rgba(61, 126, 224, 0)', color: color }
          ], { duration: 650, delay: i * 70, easing: 'ease-out' });
        });
      };
      var placePill = function () {
        var on = ba.querySelector('.biz-ba-tab.is-on');
        if (!on || !on.offsetWidth) return;
        pill.style.width = on.offsetWidth + 'px';
        pill.style.transform = 'translateX(' + on.offsetLeft + 'px)';
      };
      placePill();
      requestAnimationFrame(function () { requestAnimationFrame(function () { pill.classList.add('is-ready'); }); });
      window.addEventListener('resize', placePill);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePill);
      new MutationObserver(placePill).observe(ba.querySelector('.biz-ba-tabs'), { childList: true, subtree: true, characterData: true });
      var mode = 'together';
      var pieces = [], jobs = [], failedAt = [], placed = {}, gains = null, sources = [], stop = null, began = 0, scrubbing = false;

      var cover = ba.querySelector('.biz-ba-cover');
      cover.fetchPriority = 'high';
      cover.decoding = 'async';
      if (TINY[set]) { cover.style.backgroundImage = 'url(data:image/webp;base64,' + TINY[set] + ')'; cover.style.backgroundSize = '100% 100%'; }
      // 2026-12-30, his words: «ظهورهم في الهاتف يتأخر لين 15 ثانية أو 30 ثانية حتى يظهروا للشخص لما يدخل للموقع». The picture of a
      // player held all three versions side by side (1620 px, up to 174 KB) though only one of them shows before play. Now the first
      // picture is that one version alone (<set>-c.webp, 14 to 35 KB); the wide one comes afterwards, or at the first press of a tab.
      var lite = true;
      cover.classList.add('is-lite');
      cover.src = base + '-c.webp' + V;
      var wholeCover = function () {
        if (!lite) return;
        lite = false;
        var whole = new Image();
        // Decoded first, so the swap happens inside one frame and the picture never jumps
        var put = function () { cover.decoding = 'sync'; cover.src = whole.src; cover.classList.remove('is-lite'); };
        whole.onload = function () { if (whole.decode) whole.decode().then(put, put); else put(); };
        whole.onerror = put;
        whole.src = base + '.webp' + V;
      };
      cover.addEventListener('error', wholeCover);     // the light picture is missing: the wide one, as before
      coversIn.push(new Promise(function (done) {
        if (cover.complete && cover.naturalWidth) return done();
        cover.addEventListener('load', done);
        cover.addEventListener('error', done);
        // Sound and video never start before the pictures on a slow line: they took the line from them
        setTimeout(done, 15000);
      }));

      // Full quality where the device AND the line can take it, then the light file, then the small one that starts at once on a slow line
      var stage = ba.querySelector('.biz-ba-stage');
      var top = '', picked = null, stalls = 0, wanted = false, starting = false, shakeNext = false, slowTimer = 0;
      var healed = 0, resumeAt = 0, restBusy = false, restTries = 0, circleTimer = 0, soundsTried = false;
      var srcTurn = 0, grab = null, grabbed = 0;     // grabbed: how much of the whole-file fetch is in, 0 to 1
      var file = '';
      var smooth = function (codecs, width, height, bitrate) {
        return navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="' + codecs + '"', width: width, height: height, bitrate: bitrate, framerate: 30 } })
          .then(function (r) { return r.supported && r.smooth; })
          .catch(function () { return false; });
      };
      // The best file this DEVICE plays smoothly
      var bestFile = function () {
        if (!navigator.mediaCapabilities || !navigator.mediaCapabilities.decodingInfo) return Promise.resolve('-hd');
        return smooth('hvc1.1.6.L153.B0', 3240, 1920, 8000000).then(function (yes) {
          if (yes) return '-hevc';
          return smooth('avc1.640033', 2700, 1600, 9000000).then(function (ok) { return ok ? '-hd' : ''; });
        });
      };
      // The best file this LINE carries without stopping: a file needs about one and a half times its own rate (8, 5, 1.8 and 0.5 Mbps)
      var forLine = function () {
        var net = navigator.connection, mbps = lineSpeed();
        if (net && (net.saveData || /(^|-)(2g|3g)$/.test(net.effectiveType || ''))) return '-xs';
        if (viaSecond()) return SMALL[set] * 8 / line.b <= 5 ? '-sm' : '-xs';
        if (mbps >= 12) return top;
        return mbps >= 6.5 ? '' : mbps >= SLOW ? '-sm' : '-xs';
      };
      // The browser's own connection is the slow one and the second is good: the file is fetched whole over the second, while the intro plays
      var viaSecond = function () { return video === introEl && line.a < SLOW && line.b >= 8; };
      var drop = function () { srcTurn++; if (grab) { grab.abort(); grab = null; } };
      // Resolves when the address is set
      var setFile = function (suffix) {
        drop();
        file = suffix;
        var turn = srcTurn, direct = base + suffix + '.mp4' + V;
        var put = function (url) {
          if (turn !== srcTurn) return;
          grab = null;
          // The page's video tag asks for nothing by itself (preload none). From here on it must fetch.
          mainEl.preload = 'auto';
          mainEl.src = url;
          if (resumeAt) mainEl.addEventListener('loadedmetadata', function once() {
            mainEl.removeEventListener('loadedmetadata', once);
            if (resumeAt) mainEl.currentTime = resumeAt;
            resumeAt = 0;
          });
        };
        if (!viaSecond() || !window.AbortController) { put(direct); return Promise.resolve(); }
        grab = new AbortController();
        grabbed = 0;
        return fetch(direct, { credentials: CRED.b, signal: grab.signal }).then(function (r) {
          if (!r.ok) throw new Error('video ' + r.status);
          var all = +r.headers.get('content-length') || 0;
          if (!all || !r.body || !r.body.getReader) return r.blob();
          var reader = r.body.getReader(), parts = [], got = 0;
          return (function pump() {
            return reader.read().then(function (x) {
              if (x.done) return new Blob(parts, { type: 'video/mp4' });
              parts.push(x.value);
              got += x.value.length;
              if (turn === srcTurn) grabbed = got / all;
              return pump();
            });
          })();
        }).then(function (b) { put(URL.createObjectURL(b)); }, function (e) { if (!e || e.name !== 'AbortError') put(direct); });
      };
      var pick = function () {
        if (picked) return picked;
        var mine = picked = bestFile().then(function (suffix) {
          if (picked !== mine) return;     // meanwhile this player gave the line to another one
          top = suffix;
          return setFile(forLine());
        });
        return picked;
      };
      // No picture three and a half seconds after it was asked for: the next lighter file takes over at the same moment.
      // On the lightest file it keeps waiting, and a load that broke gets a fresh try.
      var armWatch = function () {
        clearTimeout(slowTimer);
        slowTimer = setTimeout(function () {
          if (!wanted || !ba.classList.contains('is-loading')) return;
          if (grab && grabbed > 0.5) { armWatch(); return; }     // nearly in: a new file would only start over
          if (lighter()) return;
          if (mainEl.error || mainEl.networkState === 3) useFile(file);
          else armWatch();
        }, 3500);
      };
      var useFile = function (suffix) {
        if (video === introEl) { setFile(suffix).then(handOver); if (introEl.ended) armWatch(); return; }     // it waits behind the intro: nothing to carry over
        var at = resumeAt || video.currentTime, running = !video.paused || wanted;
        resumeAt = 0;
        mainEl.addEventListener('loadedmetadata', function once() {
          mainEl.removeEventListener('loadedmetadata', once);
          mainEl.currentTime = at;
          if (running && wanted) mainEl.play().catch(function () {});
        });
        setFile(suffix);
        if (running) { ba.classList.add('is-loading'); armWatch(); }
      };
      // One step down at the same moment: full quality, then light, then small
      var lighter = function () {
        if (file === '-xs') return false;
        stalls = 0;
        useFile(file === '-sm' ? '-xs' : file === '' ? '-sm' : '');
        return true;
      };
      mainEl.addEventListener('error', function () {
        if (!picked) return;     // its download was stopped on purpose
        if (file === '-hevc') useFile('-hd');
        else if (!lighter()) ba.classList.remove('is-loading');     // nothing lighter left: no endless spinner, the next tap tries again
      });
      // When is the line too slow for this file? Two real stops (longer than a third of a second), or one stop of two and a half
      // seconds. A blink right after the start or after coming back to the video is not a slow line (2026-11-26: such blinks
      // moved a good line down to the light file, and that switch sometimes hung).
      var stalledAt = 0, stallTimer = 0;
      var stallOver = function () {
        clearTimeout(stallTimer);
        var lasted = stalledAt ? performance.now() - stalledAt : 0;
        stalledAt = 0;
        return lasted;
      };
      on('waiting', function () {
        // The circle shows only for a stop that lasts: a blink must not look like a slow line
        clearTimeout(circleTimer);
        circleTimer = setTimeout(function () {
          if (wanted && !video.paused && video.readyState < 3) ba.classList.add('is-loading');
        }, 450);
        if (video.seeking || scrubbing || !ba.classList.contains('is-started')) return;     // the visitor moved the time: that is not a slow line
        stalledAt = performance.now();
        clearTimeout(stallTimer);
        stallTimer = setTimeout(function () {
          if (stalledAt && wanted && !video.paused) { stalledAt = 0; lighter(); }
        }, 2500);
      });

      var ensureGains = function () {
        if (gains) return;
        gains = {};
        MODES.forEach(function (m) {
          gains[m] = ctx.createGain();
          gains[m].gain.value = m === mode ? 1 : 0;
          if (m !== 'sfx') { gains[m].connect(master); return; }
          // HIS ASK 2026-12-08: the sound design louder than the rest, without hurting the ear. The compressor lifts its quiet parts
          // about 7 dB (its built-in make-up gain) and keeps the loud hits below what they were before.
          var lift = ctx.createDynamicsCompressor();
          lift.threshold.value = -18; lift.knee.value = 10; lift.ratio.value = 8; lift.attack.value = 0.002; lift.release.value = 0.2;
          sfxIn = ctx.createGain();
          sfxIn.connect(lift);
          lift.connect(gains[m]);
          gains[m].connect(master);
        });
      };
      // He said: «ما يرتفعش الصوت فجأة، يرتفع تدريجيًا». A soft start, then three seconds of climbing.
      var sfxIn = null, rested = true;
      var swell = function () {
        if (!gains || !gains.sfx || mode !== 'sfx') return;
        var now = ctx.currentTime, g = gains.sfx.gain;
        g.cancelScheduledValues(now);
        g.setValueAtTime(0, now);
        g.linearRampToValueAtTime(0.3, now + 0.4);
        g.exponentialRampToValueAtTime(1.1, now + 3);
      };
      var silence = function () {
        sources.forEach(function (s) { try { s.stop(); } catch (e) {} });
        sources = [];
        placed = {};
      };
      var pieceNow = function () { return Math.max(0, Math.min(PIECES[set] - 1, Math.floor((resumeAt || video.currentTime || 0) / PIECE))); };
      // Puts one piece on the sound clock, all its versions together (the tab that is on decides which one is heard). Two pieces
      // overlap for a blink at their border, one fading into the other, so the border is not heard.
      var place = function (k) {
        if (!pieces[k] || placed[k]) return;
        var pos = Math.max(0, ctx.currentTime + 0.01 - began);
        var from = k ? k * PIECE - PIECE_FADE : 0, to = (k + 1) * PIECE + PIECE_FADE;
        var lastOne = k === PIECES[set] - 1;
        var at = Math.max(pos, from), head = Math.max(0, k * PIECE - PIECE_PAD);
        if (at >= to) return;
        placed[k] = true;
        var when = began + at;
        MODES.forEach(function (m) {
          var b = pieces[k][m];
          if (!b || at - head >= b.duration) return;
          var s = ctx.createBufferSource(), env = ctx.createGain();
          s.buffer = b;
          s.connect(env);
          env.connect(m === 'sfx' ? sfxIn : gains[m]);
          env.gain.setValueAtTime(0, when);
          env.gain.linearRampToValueAtTime(1, when + PIECE_FADE * 2);
          if (!lastOne && to - at > PIECE_FADE * 4) {
            env.gain.setValueAtTime(1, began + to - PIECE_FADE * 2);
            env.gain.linearRampToValueAtTime(0, began + to);
          }
          s.start(when, at - head);
          if (!lastOne) s.stop(began + to);
          s.onended = function () { var i = sources.indexOf(s); if (i >= 0) sources.splice(i, 1); };
          sources.push(s);
        });
      };
      var sound = function () {
        silence();
        if (!gains || video.paused || scrubbing) return;
        began = ctx.currentTime - video.currentTime;
        var k = pieceNow();
        place(k);
        place(k + 1);
        feed();
      };
      // One piece of sound, every version in it. It joins the running video the moment it is ready.
      var fetchPiece = function (k) {
        if (jobs[k]) return jobs[k];
        if (!stop && window.AbortController) stop = new AbortController();
        var job = jobs[k] = download(base + '-s' + k + '.bin' + SV, stop ? stop.signal : undefined, 'sound')
          .then(function (data) {
            var head = new DataView(data), same = {}, got = {};
            return Promise.all(MODES.map(function (m) {
              var i = PIECE_MODES.indexOf(m), at = head.getUint32(i * 8, true), size = head.getUint32(i * 8 + 4, true);
              if (!size) return null;
              if (!same[at]) same[at] = new Promise(function (ok, no) { ctx.decodeAudioData(data.slice(at, at + size), ok, no); });
              return same[at].then(function (b) { got[m] = b; });
            })).then(function () { return got; });
          })
          .then(function (got) {
            if (pieces[k]) return;
            pieces[k] = got;
            readyNext();     // the line may be free now for the next player
            if (!wanted || video.paused || video.seeking || scrubbing) return;
            if (sources.length) { var n = pieceNow(); if (k === n || k === n + 1) place(k); }
            else if (video.readyState >= 3 && ba.classList.contains('is-playing')) sound();
          })
          .catch(function (err) {
            if (jobs[k] === job) jobs[k] = null;
            if (!err || err.name !== 'AbortError') { failedAt[k] = Date.now(); console.warn('sound did not load', err); }
          });
        return job;
      };
      // Seconds of the full picture already in, ahead of this moment (while the intro plays: ahead of where it will take over)
      var inHand = function () {
        var b = mainEl.buffered, at = mainEl.currentTime;
        for (var i = 0; i < b.length; i++) if (b.start(i) <= at + 0.1 && b.end(i) > at) return b.end(i) - at;
        return 0;
      };
      // While it plays: the piece being heard and the next three are always in, one download at a time; old ones leave the memory
      var feed = function () {
        if (!gains) return;
        var k = pieceNow(), i;
        for (i = 0; i < pieces.length; i++) if (pieces[i] && (i < k - 1 || i > k + 4) && i !== 0) { pieces[i] = null; jobs[i] = null; }
        if (wanted && !video.paused && !video.seeking && !scrubbing) {
          if (ctx.state !== 'running') ctx.resume();
          // The picture runs and its sound is here, but nothing sounds: start it (no event is missed this way)
          if (!placed[k] && pieces[k] && !sources.length && video.readyState >= 3 && ba.classList.contains('is-playing') && Date.now() - healed > 400) { healed = Date.now(); sound(); return; }
          if (sources.length) { place(k); place(k + 1); }
        }
        for (i = k; i <= Math.min(k + 3, PIECES[set] - 1); i++) {
          if (pieces[i]) continue;
          // The picture comes before the sound of later: with little of the video in hand, only what is about to be heard is fetched
          if (i > k && i * PIECE - video.currentTime > 5 && inHand() < (i - k) * 5) return;
          if (!jobs[i] && !(failedAt[i] && Date.now() - failedAt[i] < 1500)) fetchPiece(i).then(function () { if (wanted && !video.paused) feed(); });
          return;
        }
      };
      var load = function () {
        audioContext();
        ensureGains();
        soundsTried = false;
        var here = fetchPiece(pieceNow());
        here.then(function () {
          soundsTried = true;     // in, or failed: the others may use the line again
          feed();
          readyNext();
        });
        return here;
      };

      // The first seconds, whole, in memory. Fetched once; a failed fetch gives null and the full file is played directly.
      var introUrl = '', introJob = null, introStop = null, introTries = 0;
      var getIntro = function () {
        if (introJob) return introJob;
        introTries++;
        introStop = window.AbortController ? new AbortController() : null;
        var job = introJob = download(base + '-i.mp4' + V, introStop ? introStop.signal : undefined, 'picture').then(function (data) {
          introStop = null;
          introUrl = URL.createObjectURL(new Blob([data], { type: 'video/mp4' }));
          introEl.preload = 'auto';
          introEl.src = introUrl;
          return introUrl;
        }).catch(function () {
          introStop = null;
          if (introJob === job) introJob = null;
          return '';
        });
        return job;
      };
      // From the intro to the full file, unseen: the full file waits, paused, on a moment a little ahead, and starts when the intro gets there.
      // On a slow line that moment is the end of the intro, so it has all of the intro's time to load.
      var handTimer = 0;
      var handOver = function () {
        clearInterval(handTimer);
        var aim = -1, warmed = false, crossing = false;
        handTimer = setInterval(function () {
          if (video !== introEl) { clearInterval(handTimer); return; }
          if (!wanted || !mainEl.getAttribute('src') || crossing) return;
          var end = introEl.duration || PIECE, now = introEl.currentTime;
          // iPhones fetch nothing until a video has played. This one has no sound, so it may start by itself behind the intro.
          if (IOS && !warmed) { warmed = true; mainEl.play().catch(function () {}); return; }
          if (mainEl.readyState < 1 || mainEl.seeking) return;
          if (aim < 0) { aim = lineSpeed() >= 12 || mainEl.src.indexOf('blob:') === 0 ? Math.min(now + 0.8, end - 0.12) : end - 0.12; mainEl.currentTime = aim; return; }
          if (mainEl.readyState < 3) return;
          if (!mainEl.paused) { mainEl.pause(); mainEl.currentTime = aim; return; }
          if (introEl.paused && !introEl.ended) return;
          if (now < aim - 0.04) return;
          if (now > aim + 0.12 && now < end - 0.5) { aim = Math.min(now + 1.5, end - 0.12); mainEl.currentTime = aim; return; }     // it was late: the next meeting point
          if (inHand() < 1 && mainEl.readyState < 4) return;
          crossing = true;
          var over = function () {
            if (!crossing) return;
            crossing = false;
            clearInterval(handTimer);
            if (!wanted || video !== introEl) { mainEl.pause(); return; }
            show(mainEl);
            introEl.pause();
            if (!ba.classList.contains('is-playing')) nowPlaying(); else tickOn();
            readyNext();
          };
          mainEl.addEventListener('playing', function once() {
            mainEl.removeEventListener('playing', once);
            if (mainEl.requestVideoFrameCallback) { mainEl.requestVideoFrameCallback(over); setTimeout(over, 120); } else setTimeout(over, 30);
          });
          mainEl.play().catch(function () { crossing = false; });
        }, 30);
      };
      // The full file takes the screen at a moment the intro does not hold
      var toMain = function (at) {
        introEl.pause();
        clearInterval(handTimer);
        show(mainEl);
        if (mainEl.readyState >= 1) { resumeAt = 0; mainEl.currentTime = at; } else resumeAt = at;
      };
      var goTo = function (at) {
        if (video === introEl) {
          if (at < (introEl.duration || 0) - 0.6) { introEl.currentTime = at; if (picked) handOver(); return; }
          var run = wanted && (!introEl.paused || introEl.ended);
          toMain(at);
          if (run) playMain();
          return;
        }
        if (mainEl.readyState >= 1) mainEl.currentTime = at; else resumeAt = at;
      };
      // The intro is over and the full file is not in yet: the circle, and no sound running ahead of the picture
      var introOver = function () {
        silence();
        ba.classList.remove('is-playing');
        if (!wanted) return;
        ba.classList.add('is-loading');
        armWatch();
      };
      // The first piece of this player's sound (every version is in it), once every picture is ready
      var restSounds = function () {
        restBusy = true;
        restTries++;
        audioContext();
        ensureGains();
        fetchPiece(pieceNow()).then(function () {
          restBusy = false;
          readyNext();
        });
      };
      var player = {
        pause: function () { leftPlaying = false; if (wanted) stopIt(); },
        // Pressed, and its picture or its sound still on the way: nothing else is fetched until it runs
        holds: function () {
          if (starting) return true;
          return wanted && !video.paused && (!ba.classList.contains('is-playing') || (!soundsTried && !pieces[pieceNow()]));
        },
        playing: function () { return wanted && !video.paused; },
        easy: function () { return !!pieces[pieceNow()] && (inHand() >= 6 || (length() && inHand() >= length() - mainEl.currentTime - 0.5)); },
        // Gives the line to the player the visitor pressed
        release: function () {
          if (stop) { stop.abort(); stop = null; }
          if (introStop) { introStop.abort(); introStop = null; introJob = null; introTries--; }
          for (var i = 0; i < jobs.length; i++) if (!pieces[i]) jobs[i] = null;
          wanted = false;
          starting = false;
          clearTimeout(slowTimer);
          clearTimeout(circleTimer);
          ba.classList.remove('is-loading');
          // One that has finished fetching for now keeps what it has: it starts at once when its turn comes
          if (!grab && mainEl.networkState !== 2) return;
          // Every other player lets go of its download, also one that was played before (measured on the live site 2026-12-07: paused videos
          // kept their streams open on the one connection, and the third video pressed waited four seconds and dropped to the small file).
          // Its picture stands in, it remembers its moment, and what it had comes back from the browser's own store.
          if (video === mainEl && ba.classList.contains('is-started')) {
            resumeAt = video.ended ? 0 : video.currentTime;
            ba.classList.remove('is-started', 'is-playing');
          }
          drop();
          picked = null;
          file = '';
          mainEl.removeAttribute('src');
          mainEl.load();
        },
        soundBusy: function () { return restBusy; },
        introBusy: function () { return !!introStop; },
        lacksIntro: function () { return !introJob && introTries < 3 && !ba.classList.contains('is-started'); },
        fetchIntro: function () { getIntro().then(readyNext); },
        lacksSound: function () {
          if (restTries >= 40) return false;
          return !pieces[pieceNow()];
        },
        restSounds: function () { restSounds(); }
      };
      players.push(player);
      var lastErr = '';
      if (DEBUG) debugRows.push(function () {
        var b = video.buffered.length ? video.buffered.end(video.buffered.length - 1) : 0;
        return set + (introUrl ? ' i' : ' -') + (video === introEl ? '*' : '') + ' ' + file + (mainEl.src.indexOf('blob:') === 0 ? ' b' : '') + ' rs' + video.readyState + ' ns' + video.networkState +
          ' t' + video.currentTime.toFixed(1) + ' buf' + b.toFixed(1) + (video.paused ? ' paused' : ' run') + (wanted ? ' W' : '') +
          (ba.classList.contains('is-playing') ? ' P' : '') + (ba.classList.contains('is-loading') ? ' L' : '') +
          (video.error ? ' err' + video.error.code : '') + (stalls ? ' st' + stalls : '') + (lastErr ? ' ' + lastErr : '');
      });

      var failed = function (err) { if (err && err.name === 'AbortError') return; console.warn(err);     // stopped or replaced on purpose is no failure
        lastErr = err && err.name; starting = false; ba.classList.remove('is-loading'); };
      var playMain = function () {
        show(mainEl);
        pick().then(function () {
          if (!wanted || video !== mainEl) return;
          if (mainEl.error) mainEl.load();     // a failed load gets a fresh try
          if (mainEl.ended) mainEl.currentTime = 0;
          mainEl.play().catch(failed);
          armWatch();     // a slow line: still no picture after three and a half seconds, and the next lighter file takes over
        });
      };
      var stopIt = function () {
        var idle = video.paused;
        wanted = false;
        starting = false;
        clearTimeout(circleTimer);
        clearTimeout(slowTimer);
        ba.classList.remove('is-loading');
        if (!idle) video.pause();
      };
      var start = function () {
        audioContext();
        keepAwake.play().catch(function () {});
        players.forEach(function (p) { if (p !== player) { p.pause(); p.release(); } });
        wanted = true;
        starting = true;
        shakeNext = true;
        // The loading circle shows only if the picture is not there within a quarter of a second: a ready video starts with no circle
        clearTimeout(circleTimer);
        circleTimer = setTimeout(function () {
          if (wanted && !ba.classList.contains('is-playing')) ba.classList.add('is-loading');
        }, 260);
        var soundReady = load();
        // A picture that is ready starts at once with its sound. 2026-12-07: a picture without its sound looks broken, so a sound still
        // on its way is waited for, up to three seconds.
        var patience = pieces[pieceNow()] ? 0 : 3000;
        var sounds = patience ? Promise.race([soundReady, new Promise(function (go) { setTimeout(go, patience); })]) : Promise.resolve();
        var atStart = video === mainEl && !resumeAt && !mainEl.currentTime && !ba.classList.contains('is-started');
        var withIntro = function (url) {
          if (!url) { if (wanted && video === mainEl) sounds.then(function () { if (wanted) playMain(); }); return; }
          sounds.then(function () {
            if (!wanted) return;
            show(introEl);
            introEl.play().catch(failed);
            pick().then(function () { if (wanted) handOver(); });
          });
        };
        if (video === introEl) { if (introEl.ended) { toMain(introEl.duration); playMain(); } else withIntro(introUrl); return; }
        if (atStart && introUrl) { withIntro(introUrl); return; }
        askLine().then(function () {
          if (!wanted) return;
          // Not in memory yet: a good line brings it in a blink; on a slow one the lightest file starts sooner by streaming
          if (atStart && line[bestLine()] >= SLOW) { getIntro().then(withIntro); return; }
          if (video === mainEl) pick();     // the picture loads while the sound does
          sounds.then(function () { if (wanted) playMain(); });
        });
      };

      frame.addEventListener('click', function (e) {
        if (e.target.closest('.biz-ba-bar') || ba.classList.contains('is-full')) return;
        playPause();
      });

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var next = tab.getAttribute('data-ba');
          if (next === mode) return;
          pressedAny = true;
          mode = next;
          seenModes[next] = true;
          guide(2600);     // let this version show for a moment, then the next unseen button starts shaking
          tabs.forEach(function (t) {
            var on = t === tab;
            t.classList.toggle('is-on', on);
            t.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          placePill();
          ba.classList.toggle('is-sfx', mode === 'sfx');
          mainEl.style.transform = introEl.style.transform = cover.style.transform = 'translateX(-' + (PANE[mode] * 100 / 3).toFixed(4) + '%)';
          wholeCover();
          if (!calm && stage.animate) {
            stage.animate([{ filter: 'blur(16px) brightness(1.3)' }, { filter: 'blur(0) brightness(1)' }], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
            flash.textContent = tab.textContent;
            flash.animate([
              { opacity: 0, transform: 'translate(-50%, -50%) scale(.8)' },
              { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.2 },
              { opacity: 1, transform: 'translate(-50%, -50%) scale(1)', offset: 0.62 },
              { opacity: 0, transform: 'translate(-50%, -50%) scale(1.06)' }
            ], { duration: 760, easing: 'ease-out' });
          }
          if (!gains) return;
          var now = ctx.currentTime, soft = mode === 'sfx' || (gains.sfx && gains.sfx.gain.value > 0.01);
          MODES.forEach(function (m) {
            if (m === 'sfx' && mode === 'sfx') { swell(); return; }
            var g = gains[m].gain;
            g.cancelScheduledValues(now);
            g.setValueAtTime(g.value, now);
            g.linearRampToValueAtTime(m === mode ? 1 : 0, now + (soft ? 0.5 : 0.03));     // into and out of the sound design: gently
          });
        });
      });

      var nowPlaying = function () {
        if (!wanted) { video.pause(); return; }
        starting = false;
        clearTimeout(slowTimer);
        clearTimeout(circleTimer);
        if (stallOver() > 350 && ++stalls >= 2 && lighter()) return;     // a lighter file takes over at the same moment
        ba.classList.remove('is-loading');
        ba.classList.add('is-playing', 'is-started');
        if (rested) { rested = false; swell(); }     // a start on the sound design climbs too
        if (shakeNext) { shakeNext = false; setTimeout(shakeTabs, 300); }
        sound();
        tickOn();
        readyNext();     // it has its picture: on a fast line the others carry on getting ready
      };
      on('playing', nowPlaying);
      // A pause also ends the loading circle: a second tap while it loads must not leave it spinning over a stopped video
      on('pause', function () {
        if (video === introEl && introEl.ended) { introOver(); return; }
        rested = true;
        clearTimeout(slowTimer);
        clearTimeout(circleTimer);
        stallOver();
        ba.classList.remove('is-playing', 'is-loading');
        silence();
        if (ba.classList.contains('is-started')) readyNext();     // the line is free: the next one on screen gets ready
      });
      on('waiting', silence);
      on('seeking', silence);
      on('seeked', function () { if (video.readyState >= 3) clearTimeout(circleTimer); sound(); });
      on('ended', function () { if (video === introEl) return; ba.classList.remove('is-playing'); silence(); setTimeout(function () { shakeTabs(true); }, 300); });
      var tip = ba.querySelector('.biz-ba-tip');
      var lastSeek = 0, ticking = false;
      var paint = function () {
        if (scrubbing || !length() || resumeAt) return;
        var part = video.currentTime / length();
        seek.value = Math.round(part * 1000);
        seek.style.setProperty('--p', (part * 100).toFixed(2) + '%');
        time.textContent = clock(video.currentTime) + ' / ' + clock(length());
      };
      var showLoaded = function () {
        var b = mainEl.buffered.length ? mainEl.buffered : video.buffered;
        if (!length() || !b.length) return;
        seek.style.setProperty('--b', (b.end(b.length - 1) / length() * 100).toFixed(1) + '%');
      };
      var tick = function () {
        paint();
        if (!video.paused && !video.ended) requestAnimationFrame(tick); else ticking = false;
      };
      var tickOn = function () { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
      mainEl.addEventListener('progress', showLoaded);
      on('loadedmetadata', paint);
      on('timeupdate', function () {
        showLoaded();
        paint();
        // The two clocks can slowly part; bring the sound back when they do
        if (sources.length && Math.abs(ctx.currentTime - began - video.currentTime) > 0.18) sound();
        else if (wanted && !video.paused) { feed(); if (lineSpeed() < 30) readyNext(); }
      });
      var beginScrub = function () {
        scrubbing = true;
        ba.classList.add('is-scrub');
      };
      var endScrub = function () {
        if (!scrubbing) return;
        scrubbing = false;
        ba.classList.remove('is-scrub');
        if (length()) goTo(seek.value / 1000 * length());
      };
      seek.addEventListener('pointerdown', beginScrub);
      seek.addEventListener('input', function () {
        if (!scrubbing) beginScrub();
        var part = seek.value / 1000;
        var at = part * length();
        seek.style.setProperty('--p', (part * 100).toFixed(2) + '%');
        time.textContent = clock(at) + ' / ' + clock(length());
        tip.textContent = clock(at);
        tip.style.left = Math.min(frame.clientWidth - 30, Math.max(30, 12 + (frame.clientWidth - 24) * part)) + 'px';
        var now = Date.now();
        if (video === mainEl && mainEl.readyState >= 1 && now - lastSeek > 90) { lastSeek = now; mainEl.currentTime = at; }
      });
      seek.addEventListener('change', endScrub);
      window.addEventListener('pointerup', endScrub);
      window.addEventListener('pointercancel', endScrub);
      ba.querySelector('.biz-ba-vol').addEventListener('input', function (e) {
        volume = e.target.value / 100;
        muted = false;
        applyVolume();
      });
      ba.querySelector('.biz-ba-mute').addEventListener('click', function () {
        if (volume === 0) { volume = 0.6; muted = false; } else muted = !muted;
        applyVolume();
      });

      // Enlarging: the real full screen where the browser has one, and a page-filling view on iPhones, which do not.
      // Either way it is the whole player that grows, so the three buttons come with it.
      var fullNow = function () { return document.fullscreenElement || document.webkitFullscreenElement; };
      var hideTimer = 0, movedAt = 0;
      var hideSoon = function () {
        clearTimeout(hideTimer);
        if (!ba.classList.contains('is-full') || video.paused) return;
        hideTimer = setTimeout(function () { if (scrubbing) hideSoon(); else ba.classList.add('is-clean'); }, 2600);
      };
      var wake = function () { ba.classList.remove('is-clean'); hideSoon(); };
      var setFull = function (on) {
        ba.classList.toggle('is-full', on);
        document.documentElement.classList.toggle('biz-ba-lock', on);
        if (on) { wake(); setTimeout(function () { shakeTabs(true); }, 380); } else { clearTimeout(hideTimer); ba.classList.remove('is-clean'); }
        setTimeout(placePill, 60);
      };
      // Enlarged: the buttons leave after a moment so only the video is on screen; a tap brings them back or sends them away
      ba.addEventListener('click', function (e) {
        if (!ba.classList.contains('is-full')) return;
        if (e.target.closest('.biz-ba-tabs, .biz-ba-bar')) { wake(); return; }
        // Enlarged too, a tap plays or pauses; the buttons come back and leave again on their own
        playPause();
        wake();
      });
      ba.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'mouse' && ba.classList.contains('is-full')) { movedAt = Date.now(); wake(); }
      });
      on('playing', hideSoon);
      on('pause', wake);
      ba.querySelector('.biz-ba-toggle').addEventListener('click', playPause);
      ba.querySelector('.biz-ba-full').addEventListener('click', function () {
        if (ba.classList.contains('is-full')) {
          var leave = document.exitFullscreen || document.webkitExitFullscreen;
          if (fullNow() && leave) leave.call(document);
          setFull(false);
          return;
        }
        setFull(true);
        var enter = ba.requestFullscreen || ba.webkitRequestFullscreen;
        if (enter) {
          try { var asked = enter.call(ba); if (asked && asked.catch) asked.catch(function () {}); } catch (e) {}
        }
      });
      var fullChanged = function () { if (!fullNow() && ba.classList.contains('is-full')) setFull(false); };
      document.addEventListener('fullscreenchange', fullChanged);
      document.addEventListener('webkitfullscreenchange', fullChanged);

      if ('IntersectionObserver' in window) {
        // Reaching the player: one shake once it has settled on screen
        var away = true;
        new IntersectionObserver(function (seen) {
          var e = seen[seen.length - 1];
          inView = e.isIntersecting && e.intersectionRatio >= 0.6;
          // HIS RULE 2026-11-25: «مش هو أسفل الصفحة والفيديو شغال فوق». A video never keeps playing where the visitor cannot
          // see it: it stops when it leaves the screen, and carries on from the same moment when he comes back to it.
          // Only a video that was playing comes back by itself, never one he stopped with his own hand.
          if (e.intersectionRatio < 0.25 && wanted && !video.paused && !ba.classList.contains('is-full')) {
            leftPlaying = true;
            stopIt();
          } else if (leftPlaying && inView) {
            leftPlaying = false;
            start();
          }
          if (!e.isIntersecting) { away = true; clearTimeout(guideTimer); return; }
          if (away && inView) { away = false; if (guideTarget()) guide(500); else setTimeout(shakeTabs, 500); }
        }, { threshold: [0, 0.25, 0.6] }).observe(frame);
      }

      whenActive(readyNext);
      whenActive(function () { askLine().then(function () { if (line.a >= SLOW) wholeCover(); }); });     // after the line is measured; on a slow one only when a tab is pressed

      Object.defineProperty(ba, '_video', { get: function () { return video; } });
      ba._where = function () { return { intro: video === introEl, ready: !!introUrl, file: file, blob: mainEl.src.indexOf('blob:') === 0, a: +line.a.toFixed(1), b: +line.b.toFixed(1) }; };
      ba._state = function () { return { mode: mode, sources: sources.length, ctx: ctx && ctx.state, drift: sources.length ? Math.round((ctx.currentTime - began - video.currentTime) * 1000) : null, sfx: gains && gains.sfx ? Math.round(gains.sfx.gain.value * 100) / 100 : null, level: master ? Math.round(master.gain.value * 100) / 100 : null }; };
    });
  })();

  // The two example months: four plain weeks, each with its videos
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
  document.querySelectorAll('.biz-cal').forEach(function (cal) {
    var box = cal.querySelector('.biz-weeks');
    var n = 0;
    cal.getAttribute('data-weeks').split(',').map(Number).forEach(function (count, w) {
      var row = document.createElement('div');
      row.className = 'biz-week';
      var name = document.createElement('span');
      name.setAttribute('data-i18n', 'biz.week' + (w + 1));
      name.textContent = 'الأسبوع ' + (w + 1);
      row.appendChild(name);
      var vids = document.createElement('span');
      if (count === 0) {
        vids.className = 'biz-week-none';
        vids.setAttribute('data-i18n', 'biz.week_none');
        vids.textContent = 'ولا فيديو';
      } else {
        vids.className = 'biz-week-vids';
        for (var i = 0; i < count; i++) {
          var v = document.createElement('i');
          v.className = 'biz-vid';
          v.style.setProperty('--n', n++);
          v.innerHTML = PLAY;
          vids.appendChild(v);
        }
      }
      row.appendChild(vids);
      box.appendChild(row);
    });
  });

  // One answer open at a time
  var faqs = document.querySelectorAll('.biz-faq details');
  faqs.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqs.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  // Phone button: appears after the top of the page, steps aside at the main buttons and the last call
  var sticky = document.getElementById('bizSticky');
  var hero = document.getElementById('hero');
  var last = document.getElementById('last');
  var mainButtons = document.querySelector('.biz-change-sec .hero-buttons');
  if (sticky && hero && last && 'IntersectionObserver' in window) {
    var heroSeen = true;
    var lastSeen = false;
    var buttonsSeen = false;
    var playerSeen = false;
    var update = function () { sticky.classList.toggle('show', !heroSeen && !lastSeen && !buttonsSeen && !playerSeen); };
    var playerGrid = document.querySelector('.biz-ba-grid');
    if (playerGrid) new IntersectionObserver(function (e) { playerSeen = e[e.length - 1].isIntersecting; update(); }).observe(playerGrid);
    new IntersectionObserver(function (e) { heroSeen = e[e.length - 1].isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(function (e) { lastSeen = e[e.length - 1].isIntersecting; update(); }).observe(last);
    if (mainButtons) new IntersectionObserver(function (e) { buttonsSeen = e[e.length - 1].isIntersecting; update(); }).observe(mainButtons);
  }
  // The same moving glare as the home page's cards
  document.querySelectorAll('.biz-step, .biz-chan, .biz-pack').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  /* Leave your number: if a visitor forgets to message on WhatsApp, the number still reaches Khalid.
     It goes through the same mail service as the contact page, inside the message, with a stand-in
     address made from the number (the service needs an address; it never receives mail). The spare
     way is the same as on the contact page. */
  var lead = document.getElementById('bizLead');
  if (lead) {
    var MAIL_API = 'https://modayver-contracts.modayver-contracts.workers.dev';
    var WEB3FORMS_KEY = '34b0facb-8684-4bd6-839c-98284eb120de';   // public form key, safe in page code
    var leadState = 'idle';   // idle → sending → sent: one number, sent once
    var leadBtn = document.getElementById('bizLeadBtn');
    var leadError = document.getElementById('bizLeadError');
    var SAY = {
      ar: { name: 'اكتب اسمك.', phone: 'اكتب رقم واتساب صحيح.', fail: 'ما انرسل رقمك. تأكد من النت وجرّب مرة ثانية.', busy: 'جاري الإرسال…' },
      en: { name: 'Please type your name.', phone: 'Please type a valid WhatsApp number.', fail: 'Your number was not sent. Check your connection and try again.', busy: 'Sending…' }
    };
    var say = function () { return SAY[document.documentElement.lang === 'en' ? 'en' : 'ar']; };

    /* Every country, the UAE first and already chosen. One line each: code|Arabic|English.
       Some countries share a code (+1, +7, +39), so the choice is kept as the country itself. */
    var GULF = ['971|الإمارات|UAE', '966|السعودية|Saudi Arabia', '965|الكويت|Kuwait', '974|قطر|Qatar', '973|البحرين|Bahrain', '968|عُمان|Oman'];
    var ARAB = [
      '964|العراق|Iraq', '962|الأردن|Jordan', '961|لبنان|Lebanon', '963|سوريا|Syria', '970|فلسطين|Palestine', '972|فلسطين|Palestine', '20|مصر|Egypt',
      '249|السودان|Sudan', '218|ليبيا|Libya', '216|تونس|Tunisia', '213|الجزائر|Algeria', '212|المغرب|Morocco', '222|موريتانيا|Mauritania',
      '967|اليمن|Yemen', '252|الصومال|Somalia', '253|جيبوتي|Djibouti', '269|جزر القمر|Comoros'
    ];
    var WORLD = [
      '93|أفغانستان|Afghanistan', '355|ألبانيا|Albania', '376|أندورا|Andorra', '244|أنغولا|Angola', '1|أنتيغوا وبربودا|Antigua and Barbuda',
      '54|الأرجنتين|Argentina', '374|أرمينيا|Armenia', '61|أستراليا|Australia', '43|النمسا|Austria', '994|أذربيجان|Azerbaijan',
      '1|الباهاما|Bahamas', '880|بنغلاديش|Bangladesh', '1|بربادوس|Barbados', '375|بيلاروسيا|Belarus', '32|بلجيكا|Belgium',
      '501|بليز|Belize', '229|بنين|Benin', '975|بوتان|Bhutan', '591|بوليفيا|Bolivia', '387|البوسنة والهرسك|Bosnia and Herzegovina',
      '267|بوتسوانا|Botswana', '55|البرازيل|Brazil', '673|بروناي|Brunei', '359|بلغاريا|Bulgaria', '226|بوركينا فاسو|Burkina Faso',
      '257|بوروندي|Burundi', '238|الرأس الأخضر|Cape Verde', '855|كمبوديا|Cambodia', '237|الكاميرون|Cameroon', '1|كندا|Canada',
      '236|أفريقيا الوسطى|Central African Republic', '235|تشاد|Chad', '56|تشيلي|Chile', '86|الصين|China', '57|كولومبيا|Colombia',
      '242|الكونغو|Congo', '243|الكونغو الديمقراطية|DR Congo', '506|كوستاريكا|Costa Rica', '225|ساحل العاج|Ivory Coast', '385|كرواتيا|Croatia',
      '53|كوبا|Cuba', '357|قبرص|Cyprus', '420|التشيك|Czechia', '45|الدنمارك|Denmark', '1|دومينيكا|Dominica',
      '1|الدومينيكان|Dominican Republic', '593|الإكوادور|Ecuador', '503|السلفادور|El Salvador', '240|غينيا الاستوائية|Equatorial Guinea', '291|إريتريا|Eritrea',
      '372|إستونيا|Estonia', '268|إسواتيني|Eswatini', '251|إثيوبيا|Ethiopia', '679|فيجي|Fiji', '358|فنلندا|Finland',
      '33|فرنسا|France', '241|الغابون|Gabon', '220|غامبيا|Gambia', '995|جورجيا|Georgia', '49|ألمانيا|Germany',
      '233|غانا|Ghana', '30|اليونان|Greece', '1|غرينادا|Grenada', '502|غواتيمالا|Guatemala', '224|غينيا|Guinea',
      '245|غينيا بيساو|Guinea-Bissau', '592|غيانا|Guyana', '509|هايتي|Haiti', '504|هندوراس|Honduras', '852|هونغ كونغ|Hong Kong',
      '36|المجر|Hungary', '354|آيسلندا|Iceland', '91|الهند|India', '62|إندونيسيا|Indonesia', '98|إيران|Iran',
      '353|أيرلندا|Ireland', '39|إيطاليا|Italy', '1|جامايكا|Jamaica', '81|اليابان|Japan',
      '7|كازاخستان|Kazakhstan', '254|كينيا|Kenya', '686|كيريباتي|Kiribati', '383|كوسوفو|Kosovo', '996|قيرغيزستان|Kyrgyzstan',
      '856|لاوس|Laos', '371|لاتفيا|Latvia', '266|ليسوتو|Lesotho', '231|ليبيريا|Liberia', '423|ليختنشتاين|Liechtenstein',
      '370|ليتوانيا|Lithuania', '352|لوكسمبورغ|Luxembourg', '853|ماكاو|Macau', '261|مدغشقر|Madagascar', '265|مالاوي|Malawi',
      '60|ماليزيا|Malaysia', '960|المالديف|Maldives', '223|مالي|Mali', '356|مالطا|Malta', '692|جزر مارشال|Marshall Islands',
      '230|موريشيوس|Mauritius', '52|المكسيك|Mexico', '691|ميكرونيزيا|Micronesia', '373|مولدوفا|Moldova', '377|موناكو|Monaco',
      '976|منغوليا|Mongolia', '382|الجبل الأسود|Montenegro', '258|موزمبيق|Mozambique', '95|ميانمار|Myanmar', '264|ناميبيا|Namibia',
      '674|ناورو|Nauru', '977|نيبال|Nepal', '31|هولندا|Netherlands', '64|نيوزيلندا|New Zealand', '505|نيكاراغوا|Nicaragua',
      '227|النيجر|Niger', '234|نيجيريا|Nigeria', '850|كوريا الشمالية|North Korea', '389|مقدونيا الشمالية|North Macedonia', '47|النرويج|Norway',
      '92|باكستان|Pakistan', '680|بالاو|Palau', '507|بنما|Panama', '675|بابوا غينيا الجديدة|Papua New Guinea', '595|باراغواي|Paraguay',
      '51|بيرو|Peru', '63|الفلبين|Philippines', '48|بولندا|Poland', '351|البرتغال|Portugal', '1|بورتوريكو|Puerto Rico',
      '40|رومانيا|Romania', '7|روسيا|Russia', '250|رواندا|Rwanda', '1|سانت كيتس ونيفيس|Saint Kitts and Nevis', '1|سانت لوسيا|Saint Lucia',
      '1|سانت فنسنت والغرينادين|Saint Vincent and the Grenadines', '685|ساموا|Samoa', '378|سان مارينو|San Marino', '239|ساو تومي وبرينسيبي|Sao Tome and Principe', '221|السنغال|Senegal',
      '381|صربيا|Serbia', '248|سيشل|Seychelles', '232|سيراليون|Sierra Leone', '65|سنغافورة|Singapore', '421|سلوفاكيا|Slovakia',
      '386|سلوفينيا|Slovenia', '677|جزر سليمان|Solomon Islands', '27|جنوب أفريقيا|South Africa', '82|كوريا الجنوبية|South Korea', '211|جنوب السودان|South Sudan',
      '34|إسبانيا|Spain', '94|سريلانكا|Sri Lanka', '597|سورينام|Suriname', '46|السويد|Sweden', '41|سويسرا|Switzerland',
      '886|تايوان|Taiwan', '992|طاجيكستان|Tajikistan', '255|تنزانيا|Tanzania', '66|تايلاند|Thailand', '670|تيمور الشرقية|Timor-Leste',
      '228|توغو|Togo', '676|تونغا|Tonga', '1|ترينيداد وتوباغو|Trinidad and Tobago', '90|تركيا|Turkey', '993|تركمانستان|Turkmenistan',
      '688|توفالو|Tuvalu', '256|أوغندا|Uganda', '380|أوكرانيا|Ukraine', '44|بريطانيا|United Kingdom', '1|أمريكا|United States',
      '598|أوروغواي|Uruguay', '998|أوزبكستان|Uzbekistan', '678|فانواتو|Vanuatu', '39|الفاتيكان|Vatican', '58|فنزويلا|Venezuela',
      '84|فيتنام|Vietnam', '260|زامبيا|Zambia', '263|زيمبابوي|Zimbabwe'
    ];
    var readRow = function (row) { var p = row.split('|'); return { code: p[0], ar: p[1], en: p[2] }; };
    var groups = [
      { ar: 'دول الخليج', en: 'Gulf countries', rows: GULF.map(readRow) },
      { ar: 'الدول العربية', en: 'Arab countries', sorted: true, rows: ARAB.map(readRow) },
      { ar: 'باقي دول العالم', en: 'Rest of the world', sorted: true, rows: WORLD.map(readRow) }
    ];
    var codeBox = document.getElementById('bizCodeBox');
    var codeSelect = document.getElementById('bizCode');
    var chosen = groups[0].rows[0];
    var filledLang = '';
    var pageLang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar'; };
    var sortName = function (c, lang) { return lang === 'en' ? c.en : c.ar.replace(/^ال/, ''); };   // البرازيل sits under ب

    var showChoice = function () {
      document.getElementById('bizCodeName').textContent = chosen[pageLang()];
      document.getElementById('bizCodeNum').textContent = '+' + chosen.code;
    };
    var fillCountries = function () {
      var lang = pageLang();
      if (lang === filledLang) return;
      filledLang = lang;
      codeBox.dir = lang === 'en' ? 'ltr' : 'rtl';
      codeSelect.textContent = '';
      groups.forEach(function (g) {
        var box = document.createElement('optgroup');
        box.label = g[lang];
        var rows = !g.sorted ? g.rows : g.rows.slice().sort(function (a, b) {
          return sortName(a, lang).localeCompare(sortName(b, lang), lang);
        });
        rows.forEach(function (c) {
          var item = new Option(c[lang] + ' ‎+' + c.code, c.code, false, c === chosen);
          item._country = c;
          box.appendChild(item);
        });
        codeSelect.appendChild(box);
      });
      showChoice();
    };
    codeSelect.addEventListener('change', function () {
      chosen = codeSelect.options[codeSelect.selectedIndex]._country;
      showChoice();
    });
    fillCountries();
    new MutationObserver(fillCountries).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    // Arabic digits, spaces, a leading zero or 00: whatever is typed becomes one full number
    var fullNumber = function (code, typed) {
      var v = String(typed).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
                           .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; }).trim();
      var international = /^(\+|00)/.test(v);
      var digits = v.replace(/\D/g, '');
      if (international) digits = digits.replace(/^00/, '');
      else if (code) {
        // Already has the country code? The length decides, because many local numbers start
        // with the same digits as their code (India 91…, Italy 39…, Kazakhstan 7…)
        var local = digits.replace(/^0+/, '');
        var hasCode = local.indexOf(code) === 0 && local.length - code.length >= [0, 10, 9, 7][code.length];
        digits = hasCode ? local : code + local;
      }
      return /^[1-9]\d{7,14}$/.test(digits) ? digits : '';
    };

    var showLeadError = function (text) {
      leadError.textContent = text;
      leadError.hidden = false;
    };

    lead.addEventListener('submit', function (e) {
      e.preventDefault();
      if (leadState !== 'idle') return;
      var f = lead.elements;
      var name = f['name'].value.trim();
      var number = fullNumber(f['code'].value, f['phone'].value);
      if (!name) { showLeadError(say().name); f['name'].focus(); return; }
      if (!number) { showLeadError(say().phone); f['phone'].focus(); return; }
      if (navigator.onLine === false) { showLeadError(say().fail); return; }

      leadState = 'sending';
      leadError.hidden = true;
      var label = leadBtn.textContent;
      leadBtn.disabled = true;
      leadBtn.textContent = say().busy;

      var message = 'عميل من ' + PAGE_NAME + ' ترك رقمه عشان تكلمه.\n\n' +
        'الاسم: ' + name + '\n' +
        'رقم الواتساب: +' + number + '\n' +
        'افتح المحادثة: https://wa.me/' + number +
        (document.documentElement.lang === 'en' ? '\n\nكان يتصفح الصفحة بالإنجليزية.' : '');

      var done = function () {
        if (leadState === 'sent') return;
        leadState = 'sent';
        lead.hidden = true;
        document.getElementById('bizLeadDone').hidden = false;
      };
      var failed = function (err) {
        console.error(err);
        if (leadState !== 'sending') return;
        leadState = 'idle';
        leadBtn.disabled = false;
        leadBtn.textContent = label;
        showLeadError(say().fail);
      };
      var spare = function () {
        var data = new FormData();
        data.append('access_key', WEB3FORMS_KEY);
        data.append('from_name', 'موقع مودايفر');
        data.append('subject', 'رقم عميل من ' + PAGE_NAME + ': ' + name);
        data.append('name', name);
        data.append('message', message);
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Accept': 'application/json' }, body: data, keepalive: true })
          .then(function (r) { return r.json(); })
          .then(function (r) {
            if (!r || String(r.success) !== 'true') throw new Error(r && r.message);
            done();
          })
          .catch(failed);
      };

      var stop = window.AbortController ? new AbortController() : null;
      var wait = setTimeout(function () { if (stop) stop.abort(); }, 8000);
      fetch(MAIL_API + '/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ name: name, email: 'wa' + number + '@lead.modayver.com', message: message, lang: 'ar', mv_check: f['mv_check'].value }),
        signal: stop ? stop.signal : undefined,
        keepalive: true
      })
        .then(function (r) {
          clearTimeout(wait);
          if (r.status === 429) return failed(new Error('too many messages'));
          return r.json().then(function (out) {
            if (!r.ok || !out || out.ok !== true) throw new Error((out && out.error) || 'status ' + r.status);
            done();
          });
        })
        .catch(function (err) {
          clearTimeout(wait);
          console.warn('mail service did not take it, using the spare way', err);
          spare();
        });
    });
  }

  // HIS RULE 2026-11-11: the address stays /business or /real-estate, never #work or #last.
  // In-page buttons scroll to their section without adding the hash; a shared link with a hash is cleaned once the page has loaded.
  var cleanAddress = function () {
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ block: 'start' });
    cleanAddress();
  });
  if (document.readyState === 'complete') setTimeout(cleanAddress, 60);
  else window.addEventListener('load', function () { setTimeout(cleanAddress, 60); });
})();
