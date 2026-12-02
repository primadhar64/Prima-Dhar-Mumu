/* Prima Dhar Mumu portfolio interactions. Configure real profile URLs below. */
const portfolioConfig = {
  fiverr: '',
  social: { fiverr: '', linkedin: '', behance: '', facebook: '', instagram: '' }
};

const projects = [
  {title:'Sunday Rituals',category:'social',label:'Social media design',description:'A warm visual direction for a made-up neighborhood café, designed to introduce its weekend brunch ritual.',image:'assets/portfolio/project-01.svg'},
  {title:'Nila Botanics',category:'branding',label:'Brand identity',description:'A personal concept for a botanical skincare range, pairing quiet typography with a fresh, tactile palette.',image:'assets/portfolio/project-02.svg'},
  {title:'Bloom Serum',category:'product',label:'Product design',description:'An illustrative product presentation exploring a bright, modern look for a fictional beauty product.',image:'assets/portfolio/project-03.svg'},
  {title:'Soft Form',category:'ai',label:'AI image concept',description:'A personal exploration of imaginative studio lighting and sculptural forms for product storytelling.',image:'assets/portfolio/project-04.svg'},
  {title:'Make Room',category:'advertising',label:'Advertising',description:'A campaign concept about making space for creative work, expressed through bold type and color.',image:'assets/portfolio/project-05.svg'},
  {title:'Field Notes',category:'print',label:'Print design',description:'A fictional travel journal cover with botanical details and a calm, editorial layout.',image:'assets/portfolio/project-06.svg'},
  {title:'Good Day Club',category:'social',label:'Social media design',description:'A cheerful collection of social templates for an imaginary community and wellness club.',image:'assets/portfolio/project-07.svg'},
  {title:'Morrow Studio',category:'branding',label:'Brand identity',description:'A contemporary identity study for a fictional independent creative studio.',image:'assets/portfolio/project-08.svg'},
  {title:'Glow Theory',category:'product',label:'Product design',description:'A playful packaging and product presentation idea for a fictional self-care collection.',image:'assets/portfolio/project-09.svg'},
  {title:'Dream in Color',category:'ai',label:'AI image concept',description:'An experimental color and texture study made as a personal creative technology concept.',image:'assets/portfolio/project-10.svg'},
  {title:'A Little More',category:'advertising',label:'Advertising',description:'An upbeat promotional poster concept for a fictional everyday essentials collection.',image:'assets/portfolio/project-11.svg'},
  {title:'Sunday Market',category:'print',label:'Print design',description:'A poster concept for an imaginary makers market, built around lively type and a sunny palette.',image:'assets/portfolio/project-12.svg'}
];

const grid = document.querySelector('#portfolio-grid');
const lightbox = document.querySelector('#lightbox');
let visibleProjects = [...projects];
let activeProjectIndex = 0;

function renderProjects(filter = 'all') {
  visibleProjects = filter === 'all' ? [...projects] : projects.filter(project => project.category === filter);
  grid.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card">
      <button class="project-open" data-index="${index}" aria-label="View ${project.title} concept">
        <img class="project-image" src="${project.image}" alt="${project.title}, a personal ${project.label.toLowerCase()} concept" loading="lazy">
      </button>
      <div class="project-caption"><strong>${project.title}</strong><span>${project.label} · Personal concept</span></div>
      <p class="project-description">${project.description}</p>
    </article>`).join('');
}

function showProject(index) {
  activeProjectIndex = (index + visibleProjects.length) % visibleProjects.length;
  const project = visibleProjects[activeProjectIndex];
  const img = lightbox.querySelector('img');
  img.src = project.image;
  img.alt = `${project.title}, a personal ${project.label.toLowerCase()} concept`;
  lightbox.querySelector('.lightbox-caption span').textContent = project.title;
  lightbox.querySelector('.lightbox-caption small').textContent = `${project.label} · Personal concept`;
  lightbox.querySelector('.lightbox-caption p').textContent = project.description;
}

document.querySelector('.filter-bar').addEventListener('click', event => {
  const button = event.target.closest('.filter-button');
  if (!button) return;
  document.querySelectorAll('.filter-button').forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  renderProjects(button.dataset.filter);
});

grid.addEventListener('click', event => {
  const button = event.target.closest('.project-open');
  if (!button) return;
  showProject(Number(button.dataset.index));
  lightbox.showModal();
  document.body.classList.add('no-scroll');
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showProject(activeProjectIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showProject(activeProjectIndex + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => document.body.classList.remove('no-scroll'));
document.addEventListener('keydown', event => {
  if (!lightbox.open) return;
  if (event.key === 'ArrowRight') showProject(activeProjectIndex + 1);
  if (event.key === 'ArrowLeft') showProject(activeProjectIndex - 1);
});

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  navLinks.classList.toggle('open', !isOpen);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navLinks.classList.remove('open');
}));

const themeToggle = document.querySelector('.theme-toggle');
function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.innerHTML = theme === 'dark' ? '<i class="fa-regular fa-sun" aria-hidden="true"></i>' : '<i class="fa-regular fa-moon" aria-hidden="true"></i>';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
const savedTheme = localStorage.getItem('prima-theme');
applyTheme(savedTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('prima-theme', next);
  applyTheme(next);
});

document.querySelector('#year').textContent = new Date().getFullYear();
const topButton = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => topButton.classList.toggle('visible', window.scrollY > 500), { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const countObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  const target = entry.target;
  const finalCount = Number(target.dataset.count);
  let current = 0;
  const step = Math.max(1, Math.ceil(finalCount / 32));
  const timer = setInterval(() => {
    current = Math.min(finalCount, current + step);
    target.textContent = current + (target.dataset.suffix || '');
    if (current >= finalCount) clearInterval(timer);
  }, 35);
  countObserver.unobserve(target);
}), { threshold: 0.7 });
document.querySelectorAll('[data-count]').forEach(element => countObserver.observe(element));

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(`Hi Prima,\n\n${data.get('message')}\n\nBest,\n${data.get('name')}\n${data.get('email')}`);
  document.querySelector('#form-note').textContent = 'Your email app is opening with the message ready to send.';
  window.location.href = `mailto:primadhar64@gmail.com?subject=${subject}&body=${body}`;
});

const fiverrLink = document.querySelector('#fiverr-link');
if (portfolioConfig.fiverr) { fiverrLink.href = portfolioConfig.fiverr; fiverrLink.target = '_blank'; fiverrLink.rel = 'noopener noreferrer'; }
document.querySelectorAll('[data-social]').forEach(link => {
  const url = portfolioConfig.social[link.dataset.social];
  if (url) { link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.removeAttribute('aria-label'); }
  else link.addEventListener('click', event => event.preventDefault());
});

renderProjects();
