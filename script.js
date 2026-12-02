// Sticky Header Background on Scroll
const p1Header = document.getElementById('p1Header');
window.addEventListener('scroll', () => {
  p1Header.classList.toggle('is-sticky', window.scrollY > 40);
});

// Slide-out Navigation Menu
const p1MenuOpen = document.getElementById('p1MenuOpen');
const p1MenuClose = document.getElementById('p1MenuClose');
const p1Drawer = document.getElementById('p1Drawer');
const p1Overlay = document.getElementById('p1Overlay');

function toggleP1Menu(isOpen) {
  p1Drawer.classList.toggle('active', isOpen);
  p1Overlay.classList.toggle('active', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

p1MenuOpen.addEventListener('click', () => toggleP1Menu(true));
p1MenuClose.addEventListener('click', () => toggleP1Menu(false));
p1Overlay.addEventListener('click', () => toggleP1Menu(false));
document.querySelectorAll('.p1-nav-item').forEach((link) => {
  link.addEventListener('click', () => toggleP1Menu(false));
});

// Featured Projects Carousel Rotation
const projectsTrack = document.getElementById('projectsTrack');
document.getElementById('nextProj').addEventListener('click', () => {
  projectsTrack.appendChild(projectsTrack.firstElementChild);
});
document.getElementById('prevProj').addEventListener('click', () => {
  projectsTrack.insertBefore(projectsTrack.lastElementChild, projectsTrack.firstElementChild);
});

// Project Case Study Modal (Client, Completion, Project Type, Authors, Budget)
const projectModal = document.getElementById('projectModal');
const closeProjectModal = document.getElementById('closeProjectModal');

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.getElementById('modalProjCategory').textContent = card.dataset.category;
    document.getElementById('modalProjTitle').textContent = card.dataset.title;
    document.getElementById('modalProjDesc').textContent = card.dataset.desc;
    document.getElementById('modalProjClient').textContent = card.dataset.client;
    document.getElementById('modalProjCompletion').textContent = card.dataset.completion;
    document.getElementById('modalProjType').textContent = card.dataset.type;
    document.getElementById('modalProjAuthors').textContent = card.dataset.authors;
    document.getElementById('modalProjBudget').textContent = card.dataset.budget;
    document.getElementById('modalProjImg').src = card.dataset.image;

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function hideProjectModal() {
  projectModal.classList.remove('active');
  document.body.style.overflow = '';
}

closeProjectModal.addEventListener('click', hideProjectModal);
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) hideProjectModal();
});

// Client Reviews Pagination (2 visible at a time across 6 reviews)
const reviewCards = Array.from(document.querySelectorAll('#reviewsTrack .testimonial-card'));
let reviewPage = 0;
const reviewsPerPage = 2;

function renderReviews() {
  const start = reviewPage * reviewsPerPage;
  reviewCards.forEach((card, idx) => {
    card.classList.toggle('hidden-review', idx < start || idx >= start + reviewsPerPage);
  });
}

document.getElementById('nextReview').addEventListener('click', () => {
  const totalPages = Math.ceil(reviewCards.length / reviewsPerPage);
  reviewPage = (reviewPage + 1) % totalPages;
  renderReviews();
});

document.getElementById('prevReview').addEventListener('click', () => {
  const totalPages = Math.ceil(reviewCards.length / reviewsPerPage);
  reviewPage = (reviewPage - 1 + totalPages) % totalPages;
  renderReviews();
});

// Let's Talk Popup Modal Controls
const openTalkModal = document.getElementById('openTalkModal');
const closeTalkModal = document.getElementById('closeTalkModal');
const talkModal = document.getElementById('talkModal');
const letsTalkForm = document.getElementById('letsTalkForm');

function setTalkModal(open) {
  talkModal.classList.toggle('active', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

openTalkModal.addEventListener('click', () => setTalkModal(true));
closeTalkModal.addEventListener('click', () => setTalkModal(false));
talkModal.addEventListener('click', (e) => {
  if (e.target === talkModal) setTalkModal(false);
});

// Escape Key closes any active modal or drawer
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setTalkModal(false);
    hideProjectModal();
    toggleP1Menu(false);
  }
});

// Handle Let's Talk Form Submission
letsTalkForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value;
  alert(`Thanks ${name}! Your message has been sent.`);
  letsTalkForm.reset();
  setTalkModal(false);
});

// Newsletter Subscribe Handler
document.getElementById('subscribeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  alert(`Subscribed with ${input.value}!`);
  input.value = '';
});