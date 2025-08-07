const services = [
  {
    id: 'candid',
    type: 'photo',
    icon: '📸',
    title: 'Candid Photography',
    description: 'We capture natural expressions and emotions as they unfold — real, unscripted, and beautiful.',
    banner: 'services/candid/banner.jpg',
    link: 'candid.html'
  },
  {
    id: 'cinematic',
    type: 'video',
    icon: '🎬',
    title: 'Cinematic Coverage',
    description: 'Cinematic wedding films with dramatic cuts, slow motion, and beautiful storytelling angles.',
    banner: 'services/cinematic/banner.jpg',
    link: 'cinematic.html'
  },
  {
    id: 'photography',
    type: 'photo',
    icon: '📷',
    title: 'Regular Photography',
    description: 'Traditional full-coverage photography with posed shots, group portraits, and family moments.',
    banner: 'services/photography/banner.jpg',
    link: 'photography.html'
  },
  {
    id: 'videography',
    type: 'video',
    icon: '🎥',
    title: 'Videography',
    description: 'Live coverage and full-length wedding/event videos with synchronized audio and transitions.',
    banner: 'services/videography/banner.jpg',
    link: 'videography.html'
  },
  {
    id: 'drone',
    type: 'video',
    icon: '🚁',
    title: 'Drone Shots',
    description: 'Capture your event from the skies — breathtaking aerial views, crowd shots, and processions.',
    banner: 'services/drone/banner.jpg',
    link: 'drone.html'
  },
  {
    id: 'screen',
    type: 'photo',
    icon: '🖥️',
    title: 'LED Screen & Display',
    description: '8*12 Screen size for real-time event streaming, slideshows, and dynamic video backgrounds.',
    banner: 'services/screen/banner.jpg',
    link: 'screen.html'
  }
];

const container = document.getElementById('servicesGrid');
let availableServices = [];

// Load only services with banner images
services.forEach(service => {
  const img = new Image();
  img.src = service.banner;

  img.onload = () => {
    availableServices.push(service);
    renderServices(availableServices); // Initial load
  };
});

// Render service cards
function renderServices(items) {
  container.innerHTML = '';
  items.forEach((service, i) => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.setAttribute('data-id', service.id);
    card.setAttribute('data-type', service.type);
    card.style.setProperty('--i', i); // animation delay

    card.innerHTML = `
      <a href="${service.link}">
        <div class="service-banner">
          <img src="${service.banner}" alt="${service.title}">
          <h3 class="service-title">${service.icon} ${service.title}</h3>
        </div>
        <p class="service-description">${service.description}</p>
      </a>
    `;

    container.appendChild(card);
  });
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    if (filter === 'all') {
      renderServices(availableServices);
    } else {
      const filtered = availableServices.filter(s => s.id === filter);
      renderServices(filtered);
    }
  });
});
