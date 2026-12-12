const imageDialog = document.querySelector('.image-dialog');
const dialogImage = imageDialog.querySelector('img');
const dialogTitle = imageDialog.querySelector('h2');
const dialogDescription = imageDialog.querySelector('.dialog-description');
const dialogCredit = imageDialog.querySelector('.dialog-credit');

document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-enlarge]');
  if (!link || !imageDialog.showModal || event.button || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const image = link.querySelector('img');
  const caption = link.closest('figure').querySelector('figcaption');
  const description = caption.querySelector('.media-description')?.textContent;
  dialogTitle.textContent = caption.querySelector('strong').textContent;
  dialogDescription.textContent = description ?? '';
  dialogDescription.hidden = !description;
  dialogCredit.textContent = caption.querySelector('.media-credit').textContent;
  dialogImage.src = link.href;
  dialogImage.alt = image.alt;
  imageDialog.showModal();
});

imageDialog.addEventListener('click', (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

const communityMap = document.querySelector('[data-community-map]');
const cityButtons = Array.from(communityMap.querySelectorAll('[data-city]'));
const cityProfiles = cityButtons.map((button) => document.getElementById(button.getAttribute('aria-controls')));
const cityPicker = communityMap.querySelector('#community-city');

function selectCity(city) {
  cityPicker.value = city;
  cityButtons.forEach((button, index) => {
    const selected = button.dataset.city === city;
    button.setAttribute('aria-pressed', String(selected));
    cityProfiles[index].hidden = !selected;
  });
}

cityButtons.forEach((button) => button.addEventListener('click', () => selectCity(button.dataset.city)));
cityPicker.addEventListener('change', () => selectCity(cityPicker.value));
selectCity('san-francisco');
cityPicker.closest('.map-picker').hidden = false;
communityMap.querySelector('.map-cities').hidden = false;

const progress = document.querySelector('.reading-progress');
const chapterLinks = Array.from(document.querySelectorAll('.chapter-nav a'));
const chapterSections = chapterLinks.map((link) => document.querySelector(link.hash));
let activeLink;

function updateReadingPosition() {
  const available = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${available > 0 ? Math.min(1, scrollY / available) : 0})`;

  const current = chapterSections.findLastIndex((section) => section.getBoundingClientRect().top <= 155);
  const link = chapterLinks[current];
  if (activeLink !== link) {
    activeLink?.removeAttribute('aria-current');
    link?.setAttribute('aria-current', 'location');
    activeLink = link;
  }
}

let pending = false;
function scheduleReadingPosition() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    updateReadingPosition();
  });
}
window.addEventListener('scroll', scheduleReadingPosition, { passive: true });
window.addEventListener('resize', scheduleReadingPosition);
window.addEventListener('load', scheduleReadingPosition);
updateReadingPosition();
