const sections = {
  wedding: ['prewedding', 'haldhi', 'sangeeth', 'weddingday', 'reception'],
  baby: ['birthday', 'babyshower'],
  corporate: [] // No sub-sections
};

const maxPhotos = 10;
const maxVideos = 5;
const galleryItems = [];

// === Generate all expected paths ===
Object.entries(sections).forEach(([category, subsections]) => {
  if (subsections.length === 0) {
    for (let i = 1; i <= maxPhotos; i++) {
      galleryItems.push({
        category,
        section: null,
        type: 'image',
        src: `gallery/${category}/photo${i}.jpg`,
        alt: `${category} Photo ${i}`
      });
    }
    for (let i = 1; i <= maxVideos; i++) {
      galleryItems.push({
        category,
        section: null,
        type: 'video',
        src: `gallery/${category}/video${i}.mp4`,
        alt: `${category} Video ${i}`
      });
    }
  } else {
    subsections.forEach(section => {
      for (let i = 1; i <= maxPhotos; i++) {
        galleryItems.push({
          category,
          section,
          type: 'image',
          src: `gallery/${category}/${section}/photo${i}.jpg`,
          alt: `${section} Photo ${i}`
        });
      }
      for (let i = 1; i <= maxVideos; i++) {
        galleryItems.push({
          category,
          section,
          type: 'video',
          src: `gallery/${category}/${section}/video${i}.mp4`,
          alt: `${section} Video ${i}`
        });
      }
    });
  }
});

// === Try rendering only available files ===
function tryRenderItem(item, index) {
  const containerId = item.section
    ? `gallery-${item.category}-${item.section}`
    : `gallery-${item.category}`;
  const container = document.getElementById(containerId);
  if (!container) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'gallery-item';
  wrapper.setAttribute('data-index', index);
  wrapper.style.setProperty('--i', index % 10);

  if (item.type === 'image') {
    const img = new Image();
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';

    img.onload = () => {
      wrapper.appendChild(img);
      container.appendChild(wrapper);
    };
    img.onerror = () => null;
  } else {
    const video = document.createElement('video');
    video.preload = 'metadata';
    const source = document.createElement('source');
    source.src = item.src;
    source.type = 'video/mp4';
    video.appendChild(source);

    video.onloadedmetadata = () => {
      wrapper.appendChild(video);
      container.appendChild(wrapper);
    };
    video.onerror = () => null;
  }
}

galleryItems.forEach((item, index) => tryRenderItem(item, index));

// === Tabs ===
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-tab');

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');

    if (sections[tab].length) {
      showSection(`${tab}-${sections[tab][0]}`);
    }
  });
});

// === Sub-nav section toggling ===
document.querySelectorAll('.sub-nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.getAttribute('data-target');
    window.location.hash = target;
    showSection(target);
  });
});

function showSection(id) {
  document.querySelectorAll('.event-section').forEach(sec => {
    sec.classList.remove('active');
  });
  const sec = document.getElementById(id);
  if (sec) sec.classList.add('active');
}

// === Load hash on page load / URL change ===
function loadFromHash() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) {
    document.querySelector('.tab-btn[data-tab="wedding"]').click();
    return;
  }

  const [cat] = hash.split('-');
  const tabBtn = document.querySelector(`.tab-btn[data-tab="${cat}"]`);
  if (tabBtn) tabBtn.click();

  setTimeout(() => showSection(hash), 50);
}

window.addEventListener('load', loadFromHash);
window.addEventListener('hashchange', loadFromHash);

// === Lightbox ===
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxCaption = document.getElementById('lightboxCaption');
let currentIndex = 0;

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
  const content = item.type === 'image'
    ? `<img src="${item.src}" alt="${item.alt}" />`
    : `<video controls autoplay><source src="${item.src}" type="video/mp4"></video>`;

  lightboxContent.innerHTML = content;
  lightboxCaption.textContent = item.alt;
  lightbox.classList.remove('hidden');
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightboxContent.innerHTML = '';
}

document.getElementById('lightboxClose').onclick = closeLightbox;
document.getElementById('prevBtn').onclick = () => {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  openLightbox(currentIndex);
};
document.getElementById('nextBtn').onclick = () => {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  openLightbox(currentIndex);
};
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') document.getElementById('prevBtn').click();
  if (e.key === 'ArrowRight') document.getElementById('nextBtn').click();
});
