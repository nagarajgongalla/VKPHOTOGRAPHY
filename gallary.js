// === CONFIGURATION ===
const folders = ['wedding', 'baby', 'outdoor'];
const maxPhotosPerFolder = 30;
const maxVideosPerFolder = 10;
const totalToShow = 60;

let currentIndex = 0;
const container = document.getElementById('galleryGrid');
const galleryItems = [];

// === Build gallery items and preload check ===
folders.forEach(folder => {
  for (let i = 1; i <= maxPhotosPerFolder; i++) {
    const src = `gallery/${folder}/photo${i}.jpg`;
    const item = {
      type: 'image',
      src,
      category: folder,
      alt: `${folder} Photo ${i}`
    };
    preloadImage(item);
  }

  for (let i = 1; i <= maxVideosPerFolder; i++) {
    const src = `gallery/${folder}/video${i}.mp4`;
    const item = {
      type: 'video',
      src,
      category: folder,
      alt: `${folder} Video ${i}`
    };
    preloadVideo(item);
  }
});

// === Preload image to check existence ===
function preloadImage(item) {
  const img = new Image();
  img.src = item.src;
  img.onload = () => {
    galleryItems.push(item);
    updateVisibleItems();
  };
}

// === Preload video to check existence ===
function preloadVideo(item) {
  const video = document.createElement('video');
  const source = document.createElement('source');
  source.src = item.src;
  video.appendChild(source);
  video.onloadedmetadata = () => {
    galleryItems.push(item);
    updateVisibleItems();
  };
}

// === Render visible items (max limit) ===
function updateVisibleItems() {
  const itemsToRender = shuffle(galleryItems).slice(0, totalToShow);
  renderGallery(itemsToRender);
}

// === Shuffle Function ===
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// === RENDER GALLERY ===
function renderGallery(items) {
  container.innerHTML = '';
  items.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.setAttribute('data-index', i);
    div.setAttribute('data-type', item.type);
    div.setAttribute('data-category', item.category);

    if (item.type === 'image') {
      div.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy" />`;
    } else {
      div.innerHTML = `<video preload="metadata"><source src="${item.src}" type="video/mp4"></video>`;
    }

    container.appendChild(div);
  });

  // Save filtered set for lightbox
  filteredItems = items;
}

// === FILTER BUTTONS ===
let filteredItems = [];
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    if (filter === 'all') renderGallery(galleryItems.slice(0, totalToShow));
    else if (filter === 'photo') renderGallery(galleryItems.filter(item => item.type === 'image'));
    else if (filter === 'video') renderGallery(galleryItems.filter(item => item.type === 'video'));
    else renderGallery(galleryItems.filter(item => item.category === filter));
  });
});

// === LIGHTBOX ===
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxCaption = document.getElementById('lightboxCaption');

container.addEventListener('click', e => {
  const item = e.target.closest('.gallery-item');
  if (!item) return;

  currentIndex = +item.getAttribute('data-index');
  showLightbox(currentIndex);
});

function showLightbox(index) {
  const item = filteredItems[index];
  let content = '';

  if (item.type === 'image') {
    content = `<img src="${item.src}" alt="${item.alt}" />`;
  } else {
    content = `<video controls autoplay><source src="${item.src}" type="video/mp4"></video>`;
  }

  lightboxContent.innerHTML = content;
  lightboxCaption.textContent = item.alt;
  lightbox.classList.remove('hidden');
}

// === LIGHTBOX NAVIGATION ===
document.getElementById('prevBtn').onclick = () => {
  currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
  showLightbox(currentIndex);
};

document.getElementById('nextBtn').onclick = () => {
  currentIndex = (currentIndex + 1) % filteredItems.length;
  showLightbox(currentIndex);
};

document.getElementById('lightboxClose').onclick = () => {
  lightbox.classList.add('hidden');
  lightboxContent.innerHTML = '';
};

document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') lightbox.classList.add('hidden');
  if (e.key === 'ArrowRight') document.getElementById('nextBtn').click();
  if (e.key === 'ArrowLeft') document.getElementById('prevBtn').click();
});

// === SECURITY: DISABLE RIGHT-CLICK & PRINTSCREEN ===
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
  if (e.key === 'PrintScreen') {
    document.body.classList.add('screenshot-block');
    alert("Screenshots are restricted.");
    setTimeout(() => document.body.classList.remove('screenshot-block'), 1500);
  }
});
