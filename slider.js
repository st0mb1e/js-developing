const slides = [
  {
    label: 'Rostov-on-Don, Admiral',
    city: 'Rostov-on-Don',
    project: 'LCD admiral',
    area: '81 m2',
    time: '3.5 months',
    cost: 'Upon request',
    image: 'assets/images/admiral.png',
    alt: 'Two armchairs beside a panoramic window in the Admiral apartment',
  },
  {
    label: 'Sochi Thieves',
    city: 'Sochi',
    project: 'Thieves',
    area: '105 m2',
    time: '4 months',
    cost: 'Upon request',
    image: 'assets/images/thieves.png',
    alt: 'Dining table and blue chairs against a white brick wall in Sochi',
  },
  {
    label: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don',
    project: 'Patriotic',
    area: '93 m2',
    time: '3 months',
    cost: 'Upon request',
    image: 'assets/images/patriotic.png',
    alt: 'Open kitchen and living room with a white TV cabinet in the Patriotic apartment',
  },
];

const slider = document.querySelector('.projects');
const photo = slider.querySelector('.projects__photo');
const fields = slider.querySelectorAll('[data-field]');
const links = slider.querySelector('.projects__links');
const dots = slider.querySelector('.projects__dots');
let currentIndex = 0;

const controls = slides.map((slide, index) => {
  const link = document.createElement('a');
  link.href = '#project-photo';
  link.className = 'projects__link';
  link.textContent = slide.label;
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showSlide(index);
  });
  links.append(link);

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'projects__dot';
  dot.setAttribute('aria-label', `Show project ${index + 1}: ${slide.label}`);
  dot.addEventListener('click', () => showSlide(index));
  dots.append(dot);

  return { link, dot };
});

function showSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  const slide = slides[currentIndex];

  photo.src = slide.image;
  photo.alt = slide.alt;
  fields.forEach((field) => {
    field.textContent = slide[field.dataset.field];
  });

  controls.forEach(({ link, dot }, position) => {
    const active = position === currentIndex;
    for (const control of [link, dot]) {
      control.classList.toggle('is-active', active);
      control.setAttribute('aria-current', String(active));
    }
  });
}

slider.querySelector('[data-prev]').addEventListener('click', () => showSlide(currentIndex - 1));
slider.querySelector('[data-next]').addEventListener('click', () => showSlide(currentIndex + 1));

slider.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

  event.preventDefault();
  showSlide(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
});

showSlide(0);
