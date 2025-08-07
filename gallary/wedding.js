// ==== CONFIGURATION ====
const sections = ['prewedding', 'haldhi', 'sangeeth', 'weddingday', 'reception'];
const maxPhotos = 10;
const maxVideos = 5;

const galleryItems = [];

// ==== DYNAMICALLY LOAD FROM FOLDER STRUCTURE ====
sections.forEach(section => {
  for (let i = 1; i <= maxPhotos; i++) {
    galleryItems.push({
      section,
      type: 'image',
      src: `gallery/wedding/${section}/photo${i}.jpg`,
      alt: `${section} Photo ${i}`
    });
  }

  for (let i = 1; i <= maxVideos; i++) {
    galleryItems.push({
      section,
      type: 'video',
      src: `gallery/wedding/${section}/video${i}.mp4`,
      alt: `${section} Video ${i}`
    });
  }
});

// ==== RENDER MEDIA ====
sections.forEach(section => {
  const container = document.getElementById(`gallery-${section}`);
  let i = 0;

  galleryItems
    .filter(item => item.section === section)
    .forEach((item, index) => {
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.setAttribute('data-index', galleryItems.indexOf(item));
      div.style.setProperty('--i', i++); // 👈 fade delay per item

      if (item.type === 'image') {
        div.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy">`;
      } else {
        div.innerHTML = `
          <video preload="metadata">
            <source src="${item.src}" type="video/mp4">
          </video>`;
      }

      container.appendChild(div);
    });
});

// ==== SECTION FILTERING ====
function showSectionFromHash() {
  const hash = window.location.hash.replace('#', '') || 'prewedding';
  document.querySelectorAll('.event-section').forEach(sec => {
    sec.classList.remove('active');
    if (sec.id === hash) sec.classList.add('active');
  });
}

document.querySelectorAll('.wedding-subnav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.getAttribute('data-target');
    window.location.hash = target;
    showSectionFromHash();
  });
});

window.addEventListener('load', showSectionFromHash);
window.addEventListener('hashchange', showSectionFromHash);

// ==== LIGHTBOX ====
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxCaption = document.getElementById('lightboxCaption');
let currentIndex = 0;

// Open lightbox on click
document.querySelectorAll('.gallery-grid').forEach(grid => {
  grid.addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    currentIndex = +item.getAttribute('data-index');
    openLightbox(currentIndex);
  });
});

function openLightbox(index) {
  const item = galleryItems[index];
  let content = '';

  if (item.type === 'image') {
    content = `<img src="${item.src}" alt="${item.alt}" />`;
  } else {
    content = `
      <video controls autoplay>
        <source src="${item.src}" type="video/mp4">
      </video>`;
  }

  lightboxContent.innerHTML = content;
  lightboxCaption.textContent = item.alt;
  lightbox.classList.remove('hidden');
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightboxContent.innerHTML = '';
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  openLightbox(currentIndex);
});
document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  openLightbox(currentIndex);
});

document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') document.getElementById('prevBtn').click();
  if (e.key === 'ArrowRight') document.getElementById('nextBtn').click();
});
