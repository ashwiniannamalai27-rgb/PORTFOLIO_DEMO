
// ==========================================
// 1. Initialize AOS Animations
// ==========================================

AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60
});


// ==========================================
// 2. Header Background + Active Dot Navigation
// ==========================================

const header = document.getElementById('mainHeader');
const sections = document.querySelectorAll('.page-section');
const dotLinks = document.querySelectorAll('.dot-link');

function updateScrollNavigation() {

  const scrollPos = window.scrollY;

  // Change header background when scrolling
  if (header) {
    header.classList.toggle('scrolled', scrollPos > 80);
  }

  let currentId = 'home';

  sections.forEach(sec => {

    const top = sec.offsetTop - 220;

    if (scrollPos >= top) {
      currentId = sec.getAttribute('id');
    }

  });

  // Update active navigation dot
  dotLinks.forEach(dot => {

    dot.classList.toggle(
      'active',
      dot.dataset.target === currentId
    );

  });

}

window.addEventListener('scroll', updateScrollNavigation);

updateScrollNavigation();


// ==========================================
// 3. Slide-out Navigation Drawer
// ==========================================

const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const navDrawer = document.getElementById('navDrawer');
const navOverlay = document.getElementById('navOverlay');

function toggleDrawer(open) {

  if (!navDrawer || !navOverlay) return;

  navDrawer.classList.toggle('active', open);

  navOverlay.classList.toggle('active', open);

}

if (menuToggle) {

  menuToggle.addEventListener('click', () => {
    toggleDrawer(true);
  });

}

if (closeMenu) {

  closeMenu.addEventListener('click', () => {
    toggleDrawer(false);
  });

}

if (navOverlay) {

  navOverlay.addEventListener('click', () => {
    toggleDrawer(false);
  });

}

document.querySelectorAll('.drawer-link').forEach(link => {

  link.addEventListener('click', () => {
    toggleDrawer(false);
  });

});


// ==========================================
// 4. YouTube Video Lightbox Modal
// ==========================================

const openYoutubeModal = document.getElementById('openYoutubeModal');
const closeYoutubeModal = document.getElementById('closeYoutubeModal');
const youtubeModal = document.getElementById('youtubeModal');
const youtubePlayer = document.getElementById('youtubePlayer');

const YOUTUBE_EMBED_URL =
  'https://www.youtube.com/embed/XrR0MPShJIc?autoplay=1&rel=0';

function openYoutube() {

  if (!youtubeModal || !youtubePlayer) return;

  youtubePlayer.src =
    youtubePlayer.getAttribute('data-src') || YOUTUBE_EMBED_URL;

  youtubeModal.classList.add('active');

  document.body.style.overflow = 'hidden';

}

function closeYoutube() {

  if (!youtubeModal || !youtubePlayer) return;

  youtubePlayer.src = '';

  youtubeModal.classList.remove('active');

  document.body.style.overflow = '';

}

if (openYoutubeModal && closeYoutubeModal && youtubeModal && youtubePlayer) {

  // Open YouTube video
  openYoutubeModal.addEventListener('click', openYoutube);

  // Close using X button
  closeYoutubeModal.addEventListener('click', closeYoutube);

  // Close when clicking outside video
  youtubeModal.addEventListener('click', (event) => {

    if (event.target === youtubeModal) {
      closeYoutube();
    }

  });

}


// ==========================================
// 5. Let's Talk Inquiry Modal
// ==========================================

const openTalkModal = document.getElementById('openTalkModal');
const closeTalkModal = document.getElementById('closeTalkModal');
const talkModal = document.getElementById('talkModal');

function setTalkModal(open) {

  if (!talkModal) return;

  talkModal.classList.toggle('active', open);

  document.body.style.overflow = open ? 'hidden' : '';

}

if (openTalkModal) {

  openTalkModal.addEventListener('click', () => {
    setTalkModal(true);
  });

}

if (closeTalkModal) {

  closeTalkModal.addEventListener('click', () => {
    setTalkModal(false);
  });

}

if (talkModal) {

  talkModal.addEventListener('click', (event) => {

    if (event.target === talkModal) {
      setTalkModal(false);
    }

  });

}


// ==========================================
// 6. Let's Talk Form Submission
// ==========================================

const letsTalkForm = document.getElementById('letsTalkForm');

if (letsTalkForm) {

  letsTalkForm.addEventListener('submit', (event) => {

    event.preventDefault();

    const senderName = document.getElementById('senderName');

    const name = senderName ? senderName.value : 'there';

    alert(`Thank you, ${name}! Your message has been sent to Richard.`);

    letsTalkForm.reset();

    setTalkModal(false);

  });

}


// ==========================================
// 7. Projects Carousel
// ==========================================

const projectsTrack = document.getElementById('projectsTrack');

const nextProj = document.getElementById('nextProj');

const prevProj = document.getElementById('prevProj');

if (projectsTrack && nextProj && prevProj) {

  // Next project
  nextProj.addEventListener('click', () => {

    if (projectsTrack.firstElementChild) {
      projectsTrack.appendChild(projectsTrack.firstElementChild);
    }

  });

  // Previous project
  prevProj.addEventListener('click', () => {

    if (projectsTrack.lastElementChild) {

      projectsTrack.insertBefore(
        projectsTrack.lastElementChild,
        projectsTrack.firstElementChild
      );

    }

  });

}


// ==========================================
// 8. Project Case Study Modal
// ==========================================

const projectModal = document.getElementById('projectModal');

const closeProjectModal = document.getElementById('closeProjectModal');

document.querySelectorAll('.project-card').forEach(card => {

  card.addEventListener('click', () => {

    const modalFields = {

      modalProjCat: 'category',
      modalProjTitle: 'title',
      modalProjDesc: 'desc',
      modalProjClient: 'client',
      modalProjCompletion: 'completion',
      modalProjType: 'type',
      modalProjAuthors: 'authors',
      modalProjBudget: 'budget'

    };

    Object.entries(modalFields).forEach(([elementId, dataName]) => {

      const element = document.getElementById(elementId);

      if (element) {
        element.textContent = card.dataset[dataName] || '';
      }

    });

    const modalImage = document.getElementById('modalProjImg');

    if (modalImage) {
      modalImage.src = card.dataset.image || '';
    }

    if (projectModal) {

      projectModal.classList.add('active');

      document.body.style.overflow = 'hidden';

    }

  });

});

function closeProjModal() {

  if (!projectModal) return;

  projectModal.classList.remove('active');

  document.body.style.overflow = '';

}

if (closeProjectModal) {

  closeProjectModal.addEventListener('click', closeProjModal);

}

if (projectModal) {

  projectModal.addEventListener('click', (event) => {

    if (event.target === projectModal) {
      closeProjModal();
    }

  });

}


// ==========================================
// 9. Escape Key - Close All Modals
// ==========================================

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    closeYoutube();

    setTalkModal(false);

    closeProjModal();

    toggleDrawer(false);

  }

});
