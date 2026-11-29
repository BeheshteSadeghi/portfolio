import { projects, featured, github } from './catalog.js';

const translations = {
  en: {
    skip: 'Skip to content', name: 'Beheshte Sadeghi Sabzevari', selected: 'Selected work',
    allProjects: 'Project catalog', specialty: 'Automation · Energy forecasting · Applied ML',
    headline: 'From raw data to workflows you can test.',
    intro: 'I build n8n and Python projects with clear inputs, runnable demos, and measurable results. Explore the source, follow a setup guide, or check how a benchmark was run.',
    explore: 'Explore projects', github: 'GitHub profile', demoLabel: 'Featured demo',
    proofTitle: 'Power grid forecasting', metric: '24 hours',
    proofBody: 'Train on a synthetic week of hourly load data and generate the next day’s forecast with a credential-free demo.',
    demoLink: 'See the demo instructions',
    projectLead: 'Six projects that show my approach to automation, forecasting, and reporting.',
    catalogLead: 'Browse all 17 projects by focus.',
    writing: 'Technical writing',
    writingLead: 'A case study on battery dispatch, reinforcement learning, and how to compare two control policies.',
    read: 'Read the case study', contact: 'Connect',
    contactLead: 'Find the source on GitHub or connect with me on LinkedIn.',
    all: 'All', automation: 'Automation', energy: 'Energy', ml: 'Applied ML', data: 'Data & tools',
    view: 'View repository', category: 'Project categories', nav: 'Main navigation',
    architecture: 'Power-grid forecasting workflow architecture', geography: 'Power BI geographic report preview',
    galleryLabel: 'Selected projects', previous: 'Previous project', next: 'Next project',
  },
  fa: {
    skip: 'رفتن به محتوای اصلی', name: 'بهشته صادقی سبزواری', selected: 'پروژه‌های شاخص',
    allProjects: 'فهرست پروژه‌ها', specialty: 'اتوماسیون، پیش‌بینی انرژی و یادگیری ماشین',
    headline: 'از دادهٔ خام تا گردش‌کار قابل آزمایش',
    intro: 'با n8n و پایتون پروژه‌هایی می‌سازم که ورودی روشن، دموی قابل اجرا و نتیجهٔ قابل اندازه‌گیری دارند. می‌توانی کد، راهنمای اجرا و روش ارزیابی هر پروژه را ببینی.',
    explore: 'دیدن پروژه‌ها', github: 'پروفایل گیت‌هاب', demoLabel: 'دموی شاخص',
    proofTitle: 'پیش‌بینی بار شبکهٔ برق', metric: '۲۴ ساعت',
    proofBody: 'این دمو از یک هفته دادهٔ مصنوعی یاد می‌گیرد و بار ساعتی روز بعد را پیش‌بینی می‌کند. برای اجرا به حساب یا کلید API نیاز ندارد.',
    demoLink: 'دیدن راهنمای اجرا',
    projectLead: 'شش نمونه از کار من در اتوماسیون، پیش‌بینی و گزارش‌دهی.',
    catalogLead: '۱۷ پروژه را بر اساس حوزه مرور کن.',
    writing: 'نوشته‌های فنی',
    writingLead: 'مطالعهٔ موردی مدیریت باتری و روش مقایسهٔ کنترل مبتنی بر یادگیری با کنترل قاعده‌محور.',
    read: 'خواندن مطالعهٔ موردی', contact: 'ارتباط',
    contactLead: 'کد پروژه‌ها در گیت‌هاب است. برای ارتباط می‌توانی در لینکدین پیام بدهی.',
    all: 'همه', automation: 'اتوماسیون', energy: 'انرژی', ml: 'یادگیری ماشین', data: 'داده و ابزار',
    view: 'دیدن مخزن', category: 'دسته‌بندی پروژه‌ها', nav: 'منوی اصلی',
    architecture: 'معماری گردش‌کار پیش‌بینی شبکهٔ برق', geography: 'پیش‌نمایش داشبورد جغرافیا در Power BI',
    galleryLabel: 'پروژه‌های شاخص', previous: 'پروژهٔ قبلی', next: 'پروژهٔ بعدی',
  },
};

const groups = ['all', 'automation', 'energy', 'ml', 'data'];
const filters = document.querySelector('#filters');
const catalog = document.querySelector('#projects');
const selections = document.querySelector('#featured-projects');
const gallery = document.querySelector('#gallery');
const galleryPosition = document.querySelector('#gallery-position');
const previousButton = document.querySelector('#gallery-prev');
const nextButton = document.querySelector('#gallery-next');
const localeButton = document.querySelector('#language');
const countLabel = document.querySelector('#result-count');
const byName = new Map(projects.map(project => [project.repo, project]));
const visuals = {
  PowerGrid_Forecasting_AnalyticalReport_Agent_n8n: ['grid-architecture.png', 'architecture'],
  PowerBI_Projects: ['geography-preview.png', 'geography'],
};
let language = 'en';
try {
  if (localStorage.getItem('portfolio-language') === 'fa') language = 'fa';
} catch {
  // The preference is optional.
}
let selectedGroup = 'all';
let galleryIndex = 0;
let galleryTimer;
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const artStyles = ['forecast', 'quality', 'audio', 'market', 'battery', 'dashboard'];

function element(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function repositoryCard(project, prominent) {
  const text = translations[language];
  const card = element('article', '', 'card');
  if (prominent && visuals[project.repo]) {
    const [source, description] = visuals[project.repo];
    const preview = element('img');
    preview.src = source;
    preview.alt = text[description];
    preview.loading = 'lazy';
    card.append(preview);
  }
  const title = language === 'fa' ? project.titleFa : project.title;
  card.append(element('h3', title));
  const stack = element('p', project.stack, 'stack');
  stack.dir = 'ltr';
  card.append(stack, element('p', language === 'fa' ? project.introFa : project.intro));
  if (prominent) card.append(element('p', language === 'fa' ? project.evidenceFa : project.evidence, 'evidence'));
  const link = element('a', text.view, 'repo-link');
  link.href = github + '/' + project.repo;
  link.setAttribute('aria-label', text.view + ' ' + title);
  card.append(link);
  return card;
}

function galleryCard(project, index) {
  const title = language === 'fa' ? project.titleFa : project.title;
  const card = element('a', '', 'gallery-card');
  card.href = github + '/' + project.repo;
  card.setAttribute('aria-label', translations[language].view + ' ' + title);
  card.setAttribute('aria-roledescription', 'slide');
  card.dataset.index = index;
  const visual = element('span', '', 'gallery-visual art-' + artStyles[index]);
  visual.setAttribute('aria-hidden', 'true');
  visual.append(element('span', '', 'art-orbit'), element('span', '', 'art-core'), element('span', '', 'art-detail'));
  const body = element('span', '', 'gallery-card-body');
  const category = element('span', project.stack, 'gallery-stack');
  category.dir = 'ltr';
  body.append(category, element('span', title, 'gallery-title'),
    element('span', language === 'fa' ? project.introFa : project.intro, 'gallery-description'));
  card.append(visual, body);
  return card;
}

function updateGallery() {
  const cards = [...selections.children];
  cards.forEach((card, index) => {
    let distance = (index - galleryIndex + cards.length) % cards.length;
    if (distance > cards.length / 2) distance -= cards.length;
    card.classList.toggle('is-active', distance === 0);
    card.classList.toggle('is-before', distance === -1);
    card.classList.toggle('is-after', distance === 1);
    card.classList.toggle('is-distant', Math.abs(distance) > 1);
    card.tabIndex = Math.abs(distance) > 1 ? -1 : 0;
    card.setAttribute('aria-hidden', String(Math.abs(distance) > 1));
  });
  const current = byName.get(featured[galleryIndex]);
  galleryPosition.textContent = `${galleryIndex + 1} / ${featured.length} · ${language === 'fa' ? current.titleFa : current.title}`;
}

function moveGallery(step) {
  galleryIndex = (galleryIndex + step + featured.length) % featured.length;
  updateGallery();
}

function stopGallery() { clearInterval(galleryTimer); }
function startGallery() {
  stopGallery();
  if (!motionPreference.matches && !document.hidden) galleryTimer = setInterval(() => moveGallery(1), 4800);
}

function switchFilter(group) {
  selectedGroup = group;
  const results = projects.filter(project => group === 'all' || group === project.group);
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.group === group));
  }
  catalog.replaceChildren(...results.map(project => repositoryCard(project, false)));
  countLabel.textContent = language === 'fa'
    ? new Intl.NumberFormat('fa').format(results.length) + ' پروژه'
    : results.length + ' projects';
}

function renderLanguage() {
  const text = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  document.title = text.name + (language === 'fa' ? ' | پورتفولیو' : ' · Engineering Portfolio');
  for (const item of document.querySelectorAll('[data-copy]')) item.textContent = text[item.dataset.copy];
  document.querySelector('nav').setAttribute('aria-label', text.nav);
  filters.setAttribute('aria-label', text.category);
  localeButton.textContent = language === 'fa' ? 'English' : 'فارسی';
  localeButton.setAttribute('aria-label', language === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی');
  filters.replaceChildren(...groups.map(group => {
    const filter = element('button', text[group]);
    filter.type = 'button';
    filter.dataset.group = group;
    filter.addEventListener('click', () => switchFilter(group));
    return filter;
  }));
  gallery.setAttribute('aria-label', text.galleryLabel);
  previousButton.setAttribute('aria-label', text.previous);
  nextButton.setAttribute('aria-label', text.next);
  selections.replaceChildren(...featured.map((repo, index) => galleryCard(byName.get(repo), index)));
  updateGallery();
  switchFilter(selectedGroup);
}

localeButton.addEventListener('click', () => {
  language = language === 'en' ? 'fa' : 'en';
  try {
    localStorage.setItem('portfolio-language', language);
  } catch {
    // The toggle still works in this tab.
  }
  renderLanguage();
});
previousButton.addEventListener('click', () => { moveGallery(-1); startGallery(); });
nextButton.addEventListener('click', () => { moveGallery(1); startGallery(); });
gallery.addEventListener('mouseenter', stopGallery);
gallery.addEventListener('mouseleave', startGallery);
gallery.addEventListener('focusin', stopGallery);
gallery.addEventListener('focusout', event => { if (!gallery.contains(event.relatedTarget)) startGallery(); });
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    moveGallery(event.key === 'ArrowRight' ? 1 : -1);
  }
});
document.addEventListener('visibilitychange', startGallery);
motionPreference.addEventListener('change', startGallery);
renderLanguage();
startGallery();
