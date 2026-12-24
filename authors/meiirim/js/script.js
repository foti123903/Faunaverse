/* ===== 1. Аудармалар: қазақша (kk), орысша (ru), ағылшынша (en) ===== */
const T = {
  kk: {
    nav_team: "Авторлар", nav_home: "Басты бет", nav_about: "Мен туралы", nav_skills: "Дағдылар", nav_portfolio: "Портфолио", nav_contact: "Байланыс",
    btn_resume: "Түйіндемені жүктеу", btn_contact: "Байланысу",
    footer_rights: "© 2026 Бейсембай Мейірім Жайыққызы. Барлық құқықтар қорғалған.",
    footer_ai: "Бұл сайт жасанды интеллект көмегімен жасалған.",
    hero_greet: "Сәлеметсіз бе, мен",
    hero_name: "Бейсембай Мейірім",
    hero_spec: "Мейрамхана ісі және мейманхана бизнесі мамандығының студенті",
    hero_text: "Нархоз университетінің 1-курс студенті. Тілдерді меңгеруге, жасанды интеллект құралдарымен жұмыс істеуге және қайырымдылыққа қызығамын.",
    hl1_t: "Алтын белгі иегері", hl1_p: "Мектепті алтын белгімен бітірдім",
    hl2_t: "ҰБТ — 116 балл", hl2_p: "Нархоз университетіне осындай нәтижемен түстім",
    hl3_t: "TOEFL ITP — 503 балл", hl3_p: "Ағылшын тілі, CEFR B1 деңгейі",
    about_title: "Мен туралы",
    about_bio: "Мен Нархоз университетінің мейрамхана ісі және мейманхана бизнесі мамандығының 1-курс студентімін. Болашақта Ritz-Carlton қонақүйіне бас администратор ретінде жұмысқа тұруды армандаймын.",
    edu_title: "Білім",
    edu1: "Нархоз университеті — Мейрамхана ісі және мейманхана бизнесі, 1-курс студенті",
    edu2: "Орта мектеп — алтын белгі иегері, ҰБТ — 116 балл",
    vol_title: "Қайырымдылық",
    vol_text: "Narxoz Charity студенттік клубының мүшесімін. Балалар үйіне, қарттар үйіне және жануарлар питомнигіне барып, азық-түлік пен жылы заттар жеткіземін. Сонымен қатар университетте қайырымдылық жәрмеңкелерін өткіземіз.",
    hob_title: "Қызығушылықтар",
    hob_text: "Сурет салу, волейбол, гитара, тілдерді үйрену.",
    goal_title: "Болашақ мақсат",
    goal_text: "5-тен астам тілді жетік меңгеру (орыс, ағылшын, қытай, француз, жапон) және Ritz-Carlton қонақүйіне бас администратор ретінде жұмысқа тұру.",
    av_title: "Менің цифрлық аватарым",
    av_text: "Өзім туралы бейнетаныстырылым.",
    av_note: "Бұл бейнеролик HeyGen арқылы жасанды интеллект көмегімен жасалған.",
    av_fallback: "Бейнеролик жақында қосылады.",
    skills_title: "Дағдылар",
    sk_ai_t: "Жасанды интеллект", sk_ai_p: "Промпт-инжиниринг; ChatGPT, Leonardo AI арқылы сурет пен видео генерациялау.",
    sk_web_t: "Веб-әзірлеу", sk_web_p: "Wix платформасында веб-сайт құру.",
    sk_off_t: "Кеңселік бағдарламалар", sk_off_p: "Microsoft Word, Excel; Google Docs, Sheets, Slides, Sites, Forms.",
    sk_med_t: "Медиа өңдеу", sk_med_p: "CapCut арқылы видео монтаждау; PicsArt арқылы фото өңдеу.",
    sk_acad_t: "Академиялық дағдылар", sk_acad_p: "ҚР құқық негіздері бойынша заңдарды меңгеру; Қазақстан тарихы бойынша аргументативті эссе жазу.",
    langs_title: "Тілдер",
    lang_kk: "Қазақ тілі", lang_kk_lv: "Меңгерген",
    lang_ru: "Орыс тілі", lang_ru_lv: "Меңгерген",
    lang_en: "Ағылшын тілі", lang_en_lv: "B1 (TOEFL ITP, 503 балл)",
    lang_next: "Болашақ жоспары: қытай, француз, жапон тілдерін меңгеру.",
    port_title: "Сертификаттар мен жетістіктер",
    port_intro: "Суретті үлкейту үшін басыңыз.",
    proj_title: "Жобалар",
    book_t: "Book Haven", book_p: "Оқырмандарға арналған кітаптар сайты, Wix платформасында жасалған.",
    contact_title: "Байланыс",
    contact_text: "Маған әлеуметтік желілер арқылы жазыңыз немесе төмендегі форманы толтырыңыз.",
    social_title: "Әлеуметтік желілер",
    form_title: "Хабарлама жіберу",
    f_name: "Аты-жөніңіз", f_email: "Электрондық пошта", f_msg: "Хабарлама", f_send: "Жіберу",
    e_name: "Аты-жөніңізді жазыңыз.", e_email: "Дұрыс пошта мекенжайын жазыңыз.", e_msg: "Хабарлама кемінде 10 таңбадан тұруы керек.",
    f_ok: "Рақмет! Хабарламаңыз қабылданды. Бұл демонстрациялық форма, деректер серверге жіберілмейді.",
    lightbox_close: "Жабу"
  },
  ru: {
    nav_team: "Авторы", nav_home: "Главная", nav_about: "Обо мне", nav_skills: "Навыки", nav_portfolio: "Портфолио", nav_contact: "Контакты",
    btn_resume: "Скачать резюме", btn_contact: "Связаться",
    footer_rights: "© 2026 Бейсембай Мейрим Жайыққызы. Все права защищены.",
    footer_ai: "Этот сайт создан с помощью искусственного интеллекта.",
    hero_greet: "Здравствуйте, я",
    hero_name: "Бейсембай Мейрим",
    hero_spec: "Студентка специальности «Ресторанное дело и гостиничный бизнес»",
    hero_text: "Студентка 1 курса Университета Нархоз. Увлекаюсь изучением языков, работой с инструментами искусственного интеллекта и благотворительностью.",
    hl1_t: "Обладатель золотой медали", hl1_p: "Окончила школу с золотой медалью",
    hl2_t: "ЕНТ — 116 баллов", hl2_p: "С таким результатом поступила в Университет Нархоз",
    hl3_t: "TOEFL ITP — 503 балла", hl3_p: "Английский язык, уровень CEFR B1",
    about_title: "Обо мне",
    about_bio: "Я студентка 1 курса Университета Нархоз, специальность «Ресторанное дело и гостиничный бизнес». В будущем мечтаю работать главным администратором в отеле Ritz-Carlton.",
    edu_title: "Образование",
    edu1: "Университет Нархоз — Ресторанное дело и гостиничный бизнес, 1 курс",
    edu2: "Средняя школа — обладатель золотой медали, ЕНТ — 116 баллов",
    vol_title: "Благотворительность",
    vol_text: "Я участница студенческого клуба Narxoz Charity. Посещаем детский дом, дом престарелых и приют для животных, привозим продукты и тёплые вещи. Также в университете проводим благотворительные ярмарки.",
    hob_title: "Увлечения",
    hob_text: "Рисование, волейбол, игра на гитаре, изучение языков.",
    goal_title: "Цели на будущее",
    goal_text: "Свободно владеть более чем 5 языками (русский, английский, китайский, французский, японский) и работать главным администратором в отеле Ritz-Carlton.",
    av_title: "Мой цифровой аватар",
    av_text: "Видеопрезентация обо мне.",
    av_note: "Этот видеоролик создан с помощью искусственного интеллекта в HeyGen.",
    av_fallback: "Видеоролик скоро появится.",
    skills_title: "Навыки",
    sk_ai_t: "Искусственный интеллект", sk_ai_p: "Промпт-инжиниринг; генерация изображений и видео в ChatGPT и Leonardo AI.",
    sk_web_t: "Веб-разработка", sk_web_p: "Создание веб-сайтов на платформе Wix.",
    sk_off_t: "Офисные программы", sk_off_p: "Microsoft Word, Excel; Google Docs, Sheets, Slides, Sites, Forms.",
    sk_med_t: "Обработка медиа", sk_med_p: "Видеомонтаж в CapCut; обработка фото в PicsArt.",
    sk_acad_t: "Академические навыки", sk_acad_p: "Изучение основ законодательства РК; написание аргументированного эссе по истории Казахстана.",
    langs_title: "Языки",
    lang_kk: "Казахский язык", lang_kk_lv: "Владею",
    lang_ru: "Русский язык", lang_ru_lv: "Владею",
    lang_en: "Английский язык", lang_en_lv: "B1 (TOEFL ITP, 503 балла)",
    lang_next: "Планы на будущее: изучить китайский, французский и японский языки.",
    port_title: "Сертификаты и достижения",
    port_intro: "Нажмите на изображение, чтобы увеличить.",
    proj_title: "Проекты",
    book_t: "Book Haven", book_p: "Сайт о книгах для читателей, создан на платформе Wix.",
    contact_title: "Контакты",
    contact_text: "Напишите мне в социальных сетях или заполните форму ниже.",
    social_title: "Социальные сети",
    form_title: "Отправить сообщение",
    f_name: "Ваше имя", f_email: "Электронная почта", f_msg: "Сообщение", f_send: "Отправить",
    e_name: "Укажите ваше имя.", e_email: "Укажите корректный адрес электронной почты.", e_msg: "Сообщение должно содержать не менее 10 символов.",
    f_ok: "Спасибо! Сообщение принято. Это демонстрационная форма, данные на сервер не отправляются.",
    lightbox_close: "Закрыть"
  },
  en: {
    nav_team: "Authors", nav_home: "Home", nav_about: "About me", nav_skills: "Skills", nav_portfolio: "Portfolio", nav_contact: "Contact",
    btn_resume: "Download resume", btn_contact: "Get in touch",
    footer_rights: "© 2026 Beisembay Meiirim Zhaiykkyzy. All rights reserved.",
    footer_ai: "This website was created with the help of artificial intelligence.",
    hero_greet: "Hello, I am",
    hero_name: "Meiirim Beisembay",
    hero_spec: "Student of Restaurant and Hotel Business",
    hero_text: "First-year student at Narxoz University. I enjoy learning languages, working with AI tools and volunteering.",
    hl1_t: "Gold medal graduate", hl1_p: "Finished school with a gold medal",
    hl2_t: "UBT — 116 points", hl2_p: "Admitted to Narxoz University with this score",
    hl3_t: "TOEFL ITP — 503 points", hl3_p: "English, CEFR B1 level",
    about_title: "About me",
    about_bio: "I am a first-year student at Narxoz University, majoring in Restaurant and Hotel Business. In the future I dream of working as a head administrator at the Ritz-Carlton hotel.",
    edu_title: "Education",
    edu1: "Narxoz University — Restaurant and Hotel Business, 1st year student",
    edu2: "High school — gold medal graduate, UBT — 116 points",
    vol_title: "Volunteering",
    vol_text: "I am a member of the Narxoz Charity student club. We visit an orphanage, a nursing home and an animal shelter, bringing food and warm items. We also hold charity fairs at the university.",
    hob_title: "Interests",
    hob_text: "Drawing, volleyball, playing the guitar, learning languages.",
    goal_title: "Future goals",
    goal_text: "To become fluent in more than five languages (Russian, English, Chinese, French, Japanese) and to work as a head administrator at the Ritz-Carlton hotel.",
    av_title: "My digital avatar",
    av_text: "A video introduction about me.",
    av_note: "This video was created with artificial intelligence using HeyGen.",
    av_fallback: "The video will be added soon.",
    skills_title: "Skills",
    sk_ai_t: "Artificial intelligence", sk_ai_p: "Prompt engineering; generating images and videos with ChatGPT and Leonardo AI.",
    sk_web_t: "Web development", sk_web_p: "Building websites on the Wix platform.",
    sk_off_t: "Office software", sk_off_p: "Microsoft Word, Excel; Google Docs, Sheets, Slides, Sites, Forms.",
    sk_med_t: "Media editing", sk_med_p: "Video editing in CapCut; photo editing in PicsArt.",
    sk_acad_t: "Academic skills", sk_acad_p: "Studied the basics of Kazakhstani law; wrote an argumentative essay on the history of Kazakhstan.",
    langs_title: "Languages",
    lang_kk: "Kazakh", lang_kk_lv: "Fluent",
    lang_ru: "Russian", lang_ru_lv: "Fluent",
    lang_en: "English", lang_en_lv: "B1 (TOEFL ITP, 503 points)",
    lang_next: "Future plans: learn Chinese, French and Japanese.",
    port_title: "Certificates and achievements",
    port_intro: "Click an image to enlarge it.",
    proj_title: "Projects",
    book_t: "Book Haven", book_p: "A website about books for readers, built on the Wix platform.",
    contact_title: "Contact",
    contact_text: "Message me on social media or fill in the form below.",
    social_title: "Social media",
    form_title: "Send a message",
    f_name: "Your name", f_email: "Email", f_msg: "Message", f_send: "Send",
    e_name: "Please enter your name.", e_email: "Please enter a valid email address.", e_msg: "The message must be at least 10 characters long.",
    f_ok: "Thank you! Your message has been received. This is a demo form, the data is not sent to a server.",
    lightbox_close: "Close"
  }
};

/* ===== 2. Сертификаттар (галерея) ===== */
const CERTS = [
  { src: "images/certificates/cert-toefl-2026.jpg",
    kk: "TOEFL ITP — 503 балл (2026)", ru: "TOEFL ITP — 503 балла (2026)", en: "TOEFL ITP — 503 points (2026)" },
  { src: "images/certificates/cert-olympiad-district-2024.jpg",
    kk: "Республикалық олимпиаданың аудандық кезеңі — I орын (2024)", ru: "Республиканская олимпиада, районный этап — I место (2024)", en: "Republican Olympiad, district stage — 1st place (2024)" },
  { src: "images/certificates/cert-olympiad-district-2023.jpg",
    kk: "Республикалық олимпиаданың аудандық кезеңі — II орын (2023)", ru: "Республиканская олимпиада, районный этап — II место (2023)", en: "Republican Olympiad, district stage — 2nd place (2023)" },
  { src: "images/certificates/cert-olympiad-regional-2025.jpg",
    kk: "Республикалық олимпиаданың облыстық кезеңі — III орын (2025)", ru: "Республиканская олимпиада, областной этап — III место (2025)", en: "Republican Olympiad, regional stage — 3rd place (2025)" },
  { src: "images/certificates/cert-art-contest-2023.jpg",
    kk: "«Мен өмірді жырлау үшін келгенмін» IV Халықаралық өнер байқауы — II дәреже (2023)", ru: "Международный конкурс «Мен өмірді жырлау үшін келгенмін» — II степень (2023)", en: "International arts contest «I came to sing of life» — 2nd degree (2023)" },
  { src: "images/certificates/cert-volleyball-best-player.jpg",
    kk: "Аймақтық волейбол жарысы — үздік ойыншы (2022–2023)", ru: "Районные соревнования по волейболу — лучший игрок (2022–2023)", en: "Regional volleyball tournament — best player (2022–2023)" },
  { src: "images/certificates/cert-volleyball-defender-2024.jpg",
    kk: "Волейбол жарыстары — «Үздік қорғаушы» (2024)", ru: "Соревнования по волейболу — «Лучший защитник» (2024)", en: "Volleyball tournament — «Best Defender» (2024)" },
  { src: "images/certificates/cert-debate-2023.jpg",
    kk: "Пікірсайыс турнирі — 1-орын (2023)", ru: "Турнир дебатов — 1 место (2023)", en: "Debate tournament — 1st place (2023)" },
  { src: "images/certificates/cert-essay-law.jpg",
    kk: "«Заң және тәртіп» — «Үздік» эссе (10 сынып)", ru: "«Закон и порядок» — эссе «Үздік» (10 класс)", en: "«Law and Order» essay — «Best» essay (grade 10)" }
];

/* ===== 3. Тіл ауыстыру ===== */
let currentLang = "kk";

function safeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* сақтау мүмкін болмаса, жай өткізіп жібереміз */ }
}

function t(key) {
  return (T[currentLang] && T[currentLang][key]) || T.kk[key] || key;
}

function applyLanguage(lang) {
  if (!T[lang]) lang = "kk";
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderGallery();
  safeSet("portfolio-lang", lang);
}

/* ===== 4. Галерея және лайтбокс ===== */
function renderGallery() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;

  gallery.innerHTML = "";
  CERTS.forEach((cert) => {
    const title = cert[currentLang] || cert.kk;
    const figure = document.createElement("figure");

    const img = document.createElement("img");
    img.src = cert.src;
    img.alt = title;
    img.loading = "lazy";

    const caption = document.createElement("figcaption");
    caption.textContent = title;

    figure.appendChild(img);
    figure.appendChild(caption);
    figure.addEventListener("click", () => openLightbox(cert.src, title));
    gallery.appendChild(figure);
  });
}

function openLightbox(src, alt) {
  const box = document.getElementById("lightbox");
  const big = document.getElementById("lightbox-img");
  if (!box || !big) return;
  big.src = src;
  big.alt = alt;
  box.classList.add("open");
}

function closeLightbox() {
  const box = document.getElementById("lightbox");
  if (box) box.classList.remove("open");
}

/* ===== 5. Байланыс формасын тексеру (демо) ===== */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements["name"];
    const email = form.elements["email"];
    const message = form.elements["message"];
    const nameErr = document.getElementById("err-name");
    const emailErr = document.getElementById("err-email");
    const msgErr = document.getElementById("err-msg");
    const result = document.getElementById("form-result");

    nameErr.textContent = name.value.trim() ? "" : t("e_name");
    emailErr.textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : t("e_email");
    msgErr.textContent = message.value.trim().length >= 10 ? "" : t("e_msg");

    const valid = !nameErr.textContent && !emailErr.textContent && !msgErr.textContent;
    result.textContent = valid ? t("f_ok") : "";
    if (valid) form.reset();
  });
}

/* ===== 6. Қараңғы режим және мобильді мәзір ===== */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function setupTheme() {
  const saved = safeGet("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      safeSet("portfolio-theme", next);
    });
  }
}

function setupMenu() {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
}

/* ===== 7. Іске қосу ===== */
document.addEventListener("DOMContentLoaded", () => {
  // Тілді ауыстыру батырмалары
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Лайтбоксты жабу
  const box = document.getElementById("lightbox");
  if (box) {
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.id === "lightbox-close") closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  setupTheme();
  setupMenu();
  setupContactForm();

  // Бірінші қосылғанда сақталған немесе қазақша тілді қолдану
  applyLanguage(safeGet("portfolio-lang") || "kk");
});
