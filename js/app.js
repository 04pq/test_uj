const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const dict = {
  ar: {
    home:'الرئيسية', departments:'القطاعات', rules:'القوانين', support:'الدعم', store:'المتجر',
    join:'دخول المدينة ↗', heroTitle:'مدينة رول بلاي… <em>تجربة لا تُنسى.</em>',
    heroDesc:'انضم إلى مجتمعنا واستمتع بتجربة لعب واقعية في مدينة مليئة بالحياة، مع أفضل الإدارات والقطاعات وخدمة استثنائية.',
    visitStore:'دخول المتجر ↗', discord:'الانضمام للديسكورد ↗', connect:'دخول السيرفر ↗', copy:'نسخ',
    viewAll:'استكشف الكل ↗', gang:'العصابات', police:'الشرطة', ems:'الإسعاف', management:'الإدارة العليا',
    rulesTeaser:'اطّلع على قوانين المدينة والتزم بها لضمان تجربة لعب أفضل للجميع.', readRules:'عرض القوانين ↗',
    supportTeaser:'قنوات التواصل وفتح التذاكر والمتجر الرسمي.', openTicket:'فتح تذكرة ↗', faq:'الأسئلة الشائعة',
    ctaTitle:'مستعد تبدأ قصتك؟', ctaDesc:'مكانك في المدينة بانتظارك.', footerLine:'مدينة واحدة، قصص لا تنتهي.',
    quick:'روابط سريعة', deptIntro:'أربعة قطاعات تشكّل ملامح الحياة داخل المدينة.',
    rulesTitle:'دليل <em>القوانين</em>', rulesIntro:'اقرأ التعليمات بعناية قبل دخول المدينة. النص الرسمي محفوظ كما ورد من إدارة السيرفر.',
    contents:'الفهرس', officialArabic:'النص الرسمي متاح بالعربية كما ورد من الإدارة.',
    supportTitle:'الدعم <em>والتواصل</em>', supportIntro:'كل قنوات المدينة الرسمية في مكان واحد.', tickets:'التذاكر',
    ticketDesc:'افتح تذكرة للتواصل مع الإدارة.', storeDesc:'تصفح متجر Scary Town.',
    discordDesc:'انضم إلى مجتمع Scary Town.', ticketRules:'قوانين التكت'
  },
  en: {
    home:'Home', departments:'Departments', rules:'Rules', support:'Support', store:'Store', join:'Join City ↗',
    heroTitle:'A roleplay city… <em>an unforgettable experience.</em>',
    heroDesc:'Join our community and enjoy an immersive roleplay experience in a living city, supported by dedicated departments and staff.',
    visitStore:'Visit Store ↗', discord:'Join Discord ↗', connect:'Connect to Server ↗', copy:'Copy',
    viewAll:'Explore all ↗', gang:'Gangs', police:'Police', ems:'EMS', management:'High Management',
    rulesTeaser:'Review the city rules and follow them to help maintain a better roleplay experience for everyone.',
    readRules:'Read the rules ↗', supportTeaser:'Official contact channels, tickets, and the server store.',
    openTicket:'Open a ticket ↗', faq:'Frequently Asked Questions', ctaTitle:'Ready to start your story?',
    ctaDesc:'Your place in the city is waiting.', footerLine:'One city. Endless stories.', quick:'Quick links',
    deptIntro:'Four departments that shape life throughout the city.', rulesTitle:'Official <em>Rulebook</em>',
    rulesIntro:'Review the instructions before joining. The official source text is preserved in Arabic as provided by the server administration.',
    contents:'CONTENTS', officialArabic:'The official source wording is preserved in Arabic.',
    supportTitle:'Support & <em>Contact</em>', supportIntro:'All official city channels in one place.', tickets:'Tickets',
    ticketDesc:'Open a ticket to contact the administration.', storeDesc:'Browse the Scary Town store.',
    discordDesc:'Join the Scary Town community.', ticketRules:'Ticket Policy'
  }
};

let lang = localStorage.getItem('st-lang') || 'ar';
if (!dict[lang]) lang = 'ar';

const faqs = [
  ['كيف أدخل إلى السيرفر؟','استخدم رابط الاتصال المباشر أو افتح F8 داخل FiveM واكتب: Connect zjj7ygp.','How do I join the server?','Use the direct connect link or open F8 in FiveM and enter: Connect zjj7ygp.'],
  ['ما رابط الديسكورد؟','رابط مجتمع Scary Town الرسمي: discord.gg/uj','What is the Discord link?','Join the official Scary Town community at discord.gg/uj.'],
  ['كيف أدخل المتجر؟','يمكنك زيارة المتجر الرسمي من زر «المتجر» أعلى الموقع.','Where is the store?','Use the Store button in the top navigation to visit the official store.'],
  ['كيف أفتح تذكرة؟','افتح رابط التكت الرسمي من صفحة الدعم، ثم وضّح موضوعك مباشرة.','How do I open a ticket?','Open the official ticket link from the Support page and explain your issue right away.'],
  ['كم المدة قبل إغلاق التكت المهمل؟','بحسب تعليمات التكت، يتم إغلاقه إذا أُهمل لمدة 6 ساعات.','When is an inactive ticket closed?','According to the ticket policy, a ticket is closed after 6 hours of inactivity.'],
  ['كيف أطلب فتح قطاع؟','افتح تذكرة تواصل مع الإدارة العليا.','How can I request a department?','Open a ticket to contact High Management.'],
  ['هل المنشن مسموح داخل التكت؟','يُمنع المنشن داخل التكت، ويحق للإداري إغلاق التذكرة عند المخالفة.','Can I mention staff in a ticket?','Mentions are prohibited in tickets; an administrator may close a ticket for this.'],
  ['أين أجد قوانين المدينة؟','تجد القوانين الرسمية في صفحة القوانين، مرتبة حسب الأقسام.','Where can I read the rules?','The Rules page presents the official rules grouped by section.'],
  ['هل حالة السيرفر مباشرة في الموقع؟','الموقع يوفّر رابط روم Server Status في ديسكورد، ولا يعرض رقماً مباشراً غير موثّق.','Does the website show live server status?','The website links to the Server Status Discord channel and does not display unverified live numbers.'],
  ['كيف أتواصل مع الإدارة؟','استخدم رابط التكت الرسمي للتواصل مع الإدارة.','How do I contact staff?','Use the official ticket link to contact the administration.'],
  ['هل أقدر أقدم على قطاع؟','توضح تعليمات السيرفر أن طلب فتح قطاع يكون عبر تذكرة للإدارة العليا.','Can I apply to a department?','The provided instructions say department-opening requests should be sent to High Management through a ticket.'],
  ['هل القوانين قابلة للتغيير؟','نعم، ورد في النص الرسمي أن القوانين قابلة للإضافة أو التعديل في أي وقت.','Can the rules change?','Yes. The official text states that rules may be added or amended at any time.']
];

const sectorData = [
  {
    id:'gang', en:'GANGS', ar:'العصابات', tag:'GANG',
    descAr:'تُعد العصابات مجموعات منظمة داخل المدينة، تسعى إلى فرض نفوذها وتحقيق مصالحها الخاصة من خلال الأنشطة غير القانونية. تتنافس العصابات فيما بينها على السيطرة والنفوذ والمناطق، وقد تنشأ بينها صراعات وتحالفات مختلفة. تعتمد كل عصابة على أفرادها وقيادتها وتنظيمها الداخلي للحفاظ على قوتها ومكانتها. ويُشكل هذا القطاع جانباً من الأحداث والتحديات الأمنية داخل المدينة.',
    descEn:'Gangs are organized groups within the city seeking influence and pursuing their interests through illegal activities. They compete over territory and power, forming rivalries and alliances. Each group relies on its members, leadership, and internal structure.',
    featuresAr:['النفوذ والمناطق','الصراعات والتحالفات','القيادة والتنظيم'],
    featuresEn:['Territory & influence','Rivalries & alliances','Leadership & structure']
  },
  {
    id:'fbi', en:'FEDERAL BUREAU', ar:'مكتب التحقيقات الفيدرالي (FBI)', tag:'FBI',
    descAr:'يُعد مكتب التحقيقات الفيدرالي (FBI) جهة أمنية متخصصة في مكافحة الجرائم الخطيرة والمنظمة، وجمع المعلومات والتحقيق في القضايا المعقدة. يعمل أفراده على مراقبة الأنشطة المشبوهة، وتتبع الشبكات الإجرامية، وجمع الأدلة وتحليلها. كما يتعاون القطاع مع الجهات الأمنية الأخرى لتنفيذ العمليات والتحقيقات المشتركة. ويهدف إلى حماية أمن المدينة ومكافحة التهديدات التي تتجاوز نطاق العمل الأمني التقليدي.',
    descEn:'The FBI is a specialized security agency focused on serious and organized crime, intelligence gathering, and complex investigations. Its agents monitor suspicious activity, track criminal networks, and gather and analyze evidence while coordinating with other agencies.',
    featuresAr:['التحقيقات المعقدة','جمع المعلومات','التنسيق الأمني'],
    featuresEn:['Complex investigations','Intelligence gathering','Agency coordination']
  },
  {
    id:'police', en:'POLICE DEPARTMENT', ar:'الشرطة', tag:'POLICE',
    descAr:'يُعد قطاع الشرطة الجهة المسؤولة عن حفظ الأمن والنظام داخل المدينة، والعمل على حماية المواطنين والممتلكات العامة والخاصة. يتولى أفراد الشرطة متابعة البلاغات الأمنية، والتعامل مع الجرائم والمخالفات، وتنظيم حركة المرور. كما يعمل القطاع على ملاحقة الخارجين عن القانون والقبض على المطلوبين وتقديمهم للعدالة. ويهدف إلى توفير بيئة آمنة ومستقرة يسودها النظام والالتزام بالقوانين.',
    descEn:'The Police Department is responsible for maintaining public order and protecting residents and property. Officers respond to reports, handle crimes and violations, regulate traffic, pursue suspects, and support a safe and orderly city.',
    featuresAr:['حفظ النظام','متابعة البلاغات','تنظيم المرور'],
    featuresEn:['Public order','Incident response','Traffic control']
  },
  {
    id:'ems', en:'EMERGENCY MEDICAL SERVICES', ar:'الإسعاف', tag:'EMS',
    descAr:'يُعدّ الإسعاف من أهم القطاعات الإنسانية والطبية، حيث يختص بتقديم الرعاية الصحية العاجلة للمصابين والمرضى في حالات الطوارئ. يعمل المسعفون على الاستجابة السريعة للبلاغات، وتقديم الإسعافات الأولية، والتعامل مع الحوادث والإصابات بمختلف أنواعها. كما يتولى القطاع نقل الحالات الحرجة إلى المستشفيات مع المحافظة على استقرار حالتهم الصحية قدر الإمكان. ويهدف الإسعاف إلى إنقاذ الأرواح، والحد من المضاعفات، وتقديم المساعدة الطبية لكل من يحتاج إليها بكل احترافية ومسؤولية.',
    descEn:'EMS provides urgent medical care to injured and ill residents during emergencies. Paramedics respond to calls, provide first aid, manage incidents and injuries, and transport critical patients to hospitals while working to stabilize their condition.',
    featuresAr:['الاستجابة للطوارئ','الإسعافات الأولية','نقل الحالات الحرجة'],
    featuresEn:['Emergency response','First aid','Critical patient transport']
  }
];

const ticketAr = [
  'قبل فتح التذكرة تأكد من جاهزيتك ووضح استفسارك او شكواك',
  'بعد فتح التذكره يرجى طرح موضوعك بشكل فوري ولاتنتظر احد يرد عليك',
  'في حال اهمال التكت لمده 6 ساعات يتم اغلاق التذكرة بشكل فوري',
  'في حال تبي تفتح قطاع يرجى فتح تذكره التواصل مع الاداره العليا',
  'يمنع منعا باتا المنشن داخل التكت واي منشن يحق للاداري يغلقه من غير مر اجعتك'
];
const ticketEn = [
  'Before opening a ticket, make sure you are ready and clearly explain your question or complaint.',
  'After opening a ticket, state your topic immediately; do not wait for someone to reply before explaining it.',
  'If a ticket is neglected for 6 hours, it will be closed immediately.',
  'To request opening a department, create a ticket to contact High Management.',
  'Mentions are strictly prohibited in tickets. An administrator may close a ticket if you mention someone.'
];

function setLang(value) {
  lang = value;
  localStorage.setItem('st-lang', value);
  document.documentElement.lang = value;
  document.documentElement.dir = value === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = document.documentElement.dir;
  const langButton = $('#langToggle');
  if (langButton) langButton.textContent = value === 'ar' ? 'EN' : 'عربي';
  $$('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (dict[value][key]) element.innerHTML = dict[value][key];
  });
  if ($('#faqList')) renderFaq();
  if ($('#sectorContent')) renderSectors();
  if ($('#ticketRulesList')) renderTicketRules();
  if ($('#rulesSections')) renderRules();
}

function renderFaq() {
  const root = $('#faqList');
  if (!root) return;
  root.innerHTML = faqs.map(item => `
    <article class="faq-item">
      <button class="faq-q" type="button" aria-expanded="false">${lang === 'ar' ? item[0] : item[2]}<span aria-hidden="true">+</span></button>
      <div class="faq-a">${lang === 'ar' ? item[1] : item[3]}</div>
    </article>
  `).join('');
  $$('.faq-q', root).forEach(button => {
    button.addEventListener('click', () => {
      const item = button.parentElement;
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
      button.querySelector('span').textContent = willOpen ? '−' : '+';
    });
  });
}

function renderSectors() {
  const root = $('#sectorContent');
  if (!root) return;
  root.innerHTML = sectorData.map((sector, index) => {
    const gallery = sector.id === 'gang' ? `
      <div class="gallery" aria-label="Gang gallery">
        ${Array.from({ length: 10 }, (_, imageIndex) => {
          const file = String(imageIndex + 1).padStart(2, '0');
          return `<figure><img loading="lazy" src="imgs/gallery/gang/${file}.jpg" alt="Gang department visual ${imageIndex + 1}"><figcaption>GANG / ARCHIVE ${file}</figcaption></figure>`;
        }).join('')}
      </div>
      <p class="concept-note">${lang === 'ar' ? 'صور أرشيفية متاحة ضمن ملفات المشروع.' : 'Archive images supplied with the project.'}</p>
    ` : '';
    const features = lang === 'ar' ? sector.featuresAr : sector.featuresEn;
    return `
      <section class="sector-block sector-${sector.id}" id="${sector.id}">
        <div class="sector-visual" data-code="${sector.tag}">
          <span class="sector-visual-index">0${index + 1} / SCARY TOWN</span>
          <strong class="sector-visual-mark">${sector.tag}</strong>
          <div class="sector-visual-caption"><span>${sector.en}</span><span>ROLEPLAY DIVISION</span></div>
        </div>
        <div class="sector-body">
          <div class="sector-title">
            <span class="kicker">${sector.tag} / CITY DIVISION</span>
            <h2>${lang === 'ar' ? sector.ar : sector.en}</h2>
            <p>${lang === 'ar' ? sector.descAr : sector.descEn}</p>
          </div>
          <div class="sector-features">${features.map(feature => `<span>${feature}</span>`).join('')}</div>
          ${gallery}
        </div>
      </section>
    `;
  }).join('');
}

function renderTicketRules() {
  const list = $('#ticketRulesList');
  if (list) list.innerHTML = (lang === 'ar' ? ticketAr : ticketEn).map(item => `<li>${item}</li>`).join('');
}

let allRules = window.SCARY_TOWN_RULES || [];
function renderRules() {
  const root = $('#rulesSections');
  if (!root) return;
  allRules = window.SCARY_TOWN_RULES || allRules;
  if (!allRules.length) {
    root.innerHTML = '<p>تعذر تحميل ملف القوانين. تأكد من وجود js/rules-data.js بجانب ملفات الموقع.</p>';
    return;
  }
  const index = $('#rulesIndex');
  if (index) {
    index.innerHTML = allRules.map((rule, i) => `<a href="#rule-${i}">${String(i + 1).padStart(2, '0')} / ${escapeHtml(rule.title)}</a>`).join('');
  }
  root.innerHTML = allRules.map((rule, i) => `
    <article class="rule-section ${i === 0 ? 'open' : ''}" id="rule-${i}">
      <button class="rule-heading" type="button" aria-expanded="${i === 0}">
        <span>${String(i + 1).padStart(2, '0')}</span>${escapeHtml(rule.title)}<span aria-hidden="true">⌄</span>
      </button>
      <div class="rule-body">${escapeHtml(rule.content)}</div>
    </article>
  `).join('');
  $$('.rule-heading', root).forEach(button => {
    button.addEventListener('click', () => {
      const section = button.parentElement;
      const willOpen = !section.classList.contains('open');
      section.classList.toggle('open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });
  const counter = $('#ruleCount');
  if (counter) counter.textContent = `${allRules.length} ${lang === 'ar' ? 'أقسام رسمية' : 'official sections'}`;
  const search = $('#ruleSearch');
  if (search) {
    search.oninput = event => {
      const query = event.target.value.trim().toLocaleLowerCase();
      $$('.rule-section', root).forEach(section => {
        section.classList.toggle('hidden', Boolean(query) && !section.textContent.toLocaleLowerCase().includes(query));
      });
    };
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

// Mobile navigation, active link, and small interactions.
const menuButton = $('.mobile-toggle');
if (menuButton) {
  menuButton.addEventListener('click', () => {
    const header = $('.header');
    const isOpen = header.classList.toggle('nav-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });
  $$('nav a', $('.header')).forEach(link => link.addEventListener('click', () => {
    $('.header')?.classList.remove('nav-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

const currentPage = location.pathname.split('/').pop() || 'index.html';
$$('.header nav a').forEach(link => {
  const target = link.getAttribute('href');
  if (target === currentPage || (currentPage === '' && target === 'index.html')) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

$('#langToggle')?.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = lang === 'ar' ? 'تم النسخ' : 'Copied';
  } catch {
    button.textContent = lang === 'ar' ? 'انسخ يدوياً' : 'Copy manually';
  }
  window.setTimeout(() => { button.textContent = original; }, 1400);
});

setLang(lang);


// Gallery viewer: opens the existing image files without changing their paths.
(() => {
  const galleryImages = () => [...document.querySelectorAll('.gallery img')];
  let activeIndex = 0, scale = 1, offsetX = 0, offsetY = 0, dragging = false, startX = 0, startY = 0;
  let viewer, stage, image, counter, zoom;
  const ensureViewer = () => {
    if (viewer) return;
    viewer = document.createElement('section');
    viewer.className = 'image-viewer';
    viewer.setAttribute('role', 'dialog');
    viewer.setAttribute('aria-modal', 'true');
    viewer.setAttribute('aria-label', 'Image viewer');
    viewer.innerHTML = `
      <div class="image-viewer-top"><strong>SCARY TOWN / IMAGE ARCHIVE</strong><div class="image-viewer-controls">
        <button type="button" data-viewer="out" aria-label="Zoom out">−</button>
        <button type="button" data-viewer="reset" aria-label="Reset zoom">↺</button>
        <button type="button" data-viewer="in" aria-label="Zoom in">+</button>
        <button type="button" data-viewer="close" aria-label="Close viewer">×</button>
      </div></div>
      <div class="image-viewer-stage"><img alt=""></div>
      <div class="image-viewer-bottom"><button type="button" data-viewer="prev" aria-label="Previous image">‹</button><span data-viewer-count>01 / 10</span><input class="image-viewer-zoom" type="range" min="1" max="4" step=".05" value="1" aria-label="Zoom level"><button type="button" data-viewer="next" aria-label="Next image">›</button></div>`;
    document.body.appendChild(viewer);
    stage = viewer.querySelector('.image-viewer-stage');
    image = stage.querySelector('img');
    counter = viewer.querySelector('[data-viewer-count]');
    zoom = viewer.querySelector('.image-viewer-zoom');
    viewer.addEventListener('click', event => {
      if (event.target === viewer || event.target.closest('[data-viewer="close"]')) close();
      const action = event.target.closest('[data-viewer]')?.dataset.viewer;
      if (action === 'in') setScale(scale + .25);
      if (action === 'out') setScale(scale - .25);
      if (action === 'reset') resetView();
      if (action === 'next') move(1);
      if (action === 'prev') move(-1);
    });
    zoom.addEventListener('input', () => setScale(Number(zoom.value)));
    stage.addEventListener('wheel', event => { event.preventDefault(); setScale(scale + (event.deltaY < 0 ? .15 : -.15)); }, { passive: false });
    stage.addEventListener('pointerdown', event => { if (scale <= 1) return; dragging = true; startX = event.clientX - offsetX; startY = event.clientY - offsetY; stage.classList.add('is-dragging'); stage.setPointerCapture(event.pointerId); });
    stage.addEventListener('pointermove', event => { if (!dragging) return; offsetX = event.clientX - startX; offsetY = event.clientY - startY; renderTransform(); });
    const stopDrag = () => { dragging = false; stage.classList.remove('is-dragging'); };
    stage.addEventListener('pointerup', stopDrag); stage.addEventListener('pointercancel', stopDrag);
  };
  const renderTransform = () => { if (image) image.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`; };
  const setScale = value => { scale = Math.max(1, Math.min(4, value)); if (scale === 1) offsetX = offsetY = 0; if (zoom) zoom.value = String(scale); renderTransform(); };
  const resetView = () => setScale(1);
  const show = () => {
    const items = galleryImages(); if (!items.length) return;
    ensureViewer(); const source = items[activeIndex];
    image.src = source.currentSrc || source.src; image.alt = source.alt || 'Sector image';
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    resetView(); viewer.classList.add('is-open'); document.body.style.overflow = 'hidden';
  };
  const close = () => { if (!viewer) return; viewer.classList.remove('is-open'); document.body.style.overflow = ''; };
  const move = direction => { const items = galleryImages(); if (!items.length) return; activeIndex = (activeIndex + direction + items.length) % items.length; show(); };
  document.addEventListener('click', event => {
    const target = event.target.closest('.gallery img'); if (!target) return;
    const items = galleryImages(); activeIndex = items.indexOf(target); show();
  });
  document.addEventListener('keydown', event => {
    if (!viewer?.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === '+' || event.key === '=') setScale(scale + .25);
    if (event.key === '-') setScale(scale - .25);
  });
})();
