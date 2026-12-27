const modal = document.querySelector('dialog');
const photos = [...document.querySelectorAll('a[data-caption]')];
const image = modal.querySelector('img');
let current = 0;
function display(index) {
  current = (index + photos.length) % photos.length;
  const item = photos[current];
  image.src = item.href;
  image.alt = item.dataset.caption;
  modal.querySelector('figcaption').textContent = image.alt;
}
if (modal.showModal) photos.forEach(link => link.setAttribute('aria-haspopup', 'dialog'));
photos.forEach((link, index) => link.addEventListener('click', event => {
  if (!modal.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  display(index);
  modal.showModal();
}));
modal.querySelector('.prev').onclick = () => display(current - 1);
modal.querySelector('.next').onclick = () => display(current + 1);
modal.querySelector('.exit').onclick = () => modal.close();
modal.addEventListener('click', event => {
  if (event.target === modal) modal.close();
});
modal.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') display(current + 1);
  if (event.key === 'ArrowLeft') display(current - 1);
});
let start;
modal.addEventListener('touchstart', event => {start = event.touches[0].clientX}, {passive:true});
modal.addEventListener('touchend', event => {
  const offset = event.changedTouches[0].clientX - start;
  if (Math.abs(offset) > 60) display(current - Math.sign(offset));
}, {passive:true});

const sources = photos.map(item => item.getAttribute('href'));
document.querySelectorAll('[data-preview]').forEach(button => {
  button.onclick = () => {
    const index = sources.findIndex(src => src.endsWith('/' + button.dataset.preview + '.webp'));
    if (index >= 0) {
      display(index);
      modal.showModal();
    }
  };
});
