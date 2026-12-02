// Subtle fade-in reveal on scroll for demo cards and features
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.demo-card, .feature-item');
  items.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s`;
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });
});
