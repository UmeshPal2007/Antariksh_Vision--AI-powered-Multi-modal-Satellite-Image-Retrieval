// Mock Data
const mockImages = [
  {
    id: 'img_001',
    title: 'Agricultural Fields - Punjab',
    sensor: 'Sentinel-2',
    date: '2024-01-15',
    cloudCover: 12,
    coordinates: '31.5204°N, 74.3587°E',
    resolution: '10m',
    landCover: 'Agriculture',
    similarity: 0.95,
    classification: { agriculture: 0.65, urban: 0.20, water: 0.10, forest: 0.05 }
  },
  {
    id: 'img_002',
    title: 'Urban Development - Bangalore',
    sensor: 'Landsat-8',
    date: '2024-01-14',
    cloudCover: 8,
    coordinates: '12.9716°N, 77.5946°E',
    resolution: '30m',
    landCover: 'Urban',
    similarity: 0.88,
    classification: { agriculture: 0.15, urban: 0.70, water: 0.05, forest: 0.10 }
  },
  {
    id: 'img_003',
    title: 'Forest Coverage - Western Ghats',
    sensor: 'Resourcesat-2',
    date: '2024-01-13',
    cloudCover: 25,
    coordinates: '11.9416°N, 75.3554°E',
    resolution: '5.8m',
    landCover: 'Forest',
    similarity: 0.82,
    classification: { agriculture: 0.10, urban: 0.05, water: 0.10, forest: 0.75 }
  },
  {
    id: 'img_004',
    title: 'Water Bodies - Kashmir',
    sensor: 'Sentinel-2',
    date: '2024-01-12',
    cloudCover: 15,
    coordinates: '34.0837°N, 74.7973°E',
    resolution: '10m',
    landCover: 'Water',
    similarity: 0.91,
    classification: { agriculture: 0.10, urban: 0.05, water: 0.80, forest: 0.05 }
  },
  {
    id: 'img_005',
    title: 'Agricultural Fields - Haryana',
    sensor: 'Landsat-8',
    date: '2024-01-11',
    cloudCover: 5,
    coordinates: '29.2183°N, 77.6054°E',
    resolution: '30m',
    landCover: 'Agriculture',
    similarity: 0.85,
    classification: { agriculture: 0.72, urban: 0.15, water: 0.08, forest: 0.05 }
  },
  {
    id: 'img_006',
    title: 'Coastal Urban - Mumbai',
    sensor: 'Sentinel-2',
    date: '2024-01-10',
    cloudCover: 18,
    coordinates: '19.0760°N, 72.8777°E',
    resolution: '10m',
    landCover: 'Urban',
    similarity: 0.79,
    classification: { agriculture: 0.08, urban: 0.75, water: 0.12, forest: 0.05 }
  },
  {
    id: 'img_007',
    title: 'Desert Region - Rajasthan',
    sensor: 'Resourcesat-2',
    date: '2024-01-09',
    cloudCover: 2,
    coordinates: '27.2232°N, 70.2381°E',
    resolution: '5.8m',
    landCover: 'Agriculture',
    similarity: 0.76,
    classification: { agriculture: 0.35, urban: 0.10, water: 0.05, forest: 0.50 }
  },
  {
    id: 'img_008',
    title: 'Mountain Region - Himachal',
    sensor: 'Sentinel-2',
    date: '2024-01-08',
    cloudCover: 35,
    coordinates: '32.2288°N, 76.9905°E',
    resolution: '10m',
    landCover: 'Forest',
    similarity: 0.73,
    classification: { agriculture: 0.05, urban: 0.02, water: 0.15, forest: 0.78 }
  },
  {
    id: 'img_009',
    title: 'Wetlands - Kerala',
    sensor: 'Landsat-8',
    date: '2024-01-07',
    cloudCover: 42,
    coordinates: '9.9312°N, 76.2673°E',
    resolution: '30m',
    landCover: 'Water',
    similarity: 0.68,
    classification: { agriculture: 0.15, urban: 0.10, water: 0.70, forest: 0.05 }
  },
  {
    id: 'img_010',
    title: 'Mixed Land Use - Delhi',
    sensor: 'Sentinel-2',
    date: '2024-01-06',
    cloudCover: 22,
    coordinates: '28.7041°N, 77.1025°E',
    resolution: '10m',
    landCover: 'Urban',
    similarity: 0.81,
    classification: { agriculture: 0.20, urban: 0.65, water: 0.08, forest: 0.07 }
  }
];

// Generate more images for dataset
function generateDataset() {
  const locations = ['Punjab', 'Gujarat', 'Maharashtra', 'Uttar Pradesh', 'Madhya Pradesh', 'Rajasthan', 'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Assam'];
  const sensors = ['Sentinel-2', 'Landsat-8', 'Resourcesat-2'];
  const types = ['Agricultural Fields', 'Urban Development', 'Forest Coverage', 'Water Bodies', 'Mixed Land Use'];

  const dataset = [];
  for (let i = 0; i < 50; i++) {
    dataset.push({
      id: `img_${String(i + 11).padStart(3, '0')}`,
      title: `${types[i % types.length]} - ${locations[i % locations.length]}`,
      sensor: sensors[i % sensors.length],
      date: new Date(2024, 0, 30 - (i % 30)).toISOString().split('T')[0],
      cloudCover: Math.floor(Math.random() * 100),
      coordinates: `${(10 + Math.random() * 30).toFixed(4)}°N, ${(68 + Math.random() * 20).toFixed(4)}°E`,
      resolution: ['5.8m', '10m', '30m'][i % 3],
      landCover: types[i % types.length].split(' - ')[0],
      similarity: 0.6 + Math.random() * 0.35,
      classification: {
        agriculture: Math.random(),
        urban: Math.random(),
        water: Math.random(),
        forest: Math.random()
      }
    });
  }
  return dataset;
}

const allImages = [...mockImages, ...generateDataset()];
let currentPage = 1;
const imagesPerPage = 12;
let filteredImages = [...allImages];

// Router
class Router {
  constructor() {
    this.pages = {};
    this.currentPage = 'home';
  }

  register(page, callback) {
    this.pages[page] = callback;
  }

  navigate(page, params = {}) {
    window.location.hash = `#/${page}${params.id ? `/${params.id}` : ''}`;
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  }

  handleRoute() {
    const hash = window.location.hash.slice(2);
    const [page, ...params] = hash.split('/');
    const currentPageName = page || 'home';

    if (this.pages[currentPageName]) {
      this.pages[currentPageName]({ id: params[0] });
    }

    this.updateNavigation(currentPageName);
  }

  updateNavigation(page) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === page) {
        link.classList.add('active');
      }
    });
  }

  showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`${pageId}-page`).classList.add('active');
    window.scrollTo(0, 0);
  }
}

const router = new Router();

// Page Renderers
function showHome() {
  router.showPage('home');
  animateStats();
  createSolarSystem();
}

function showDashboard() {
  router.showPage('dashboard');
  setupUploadWidget();
  setupDashboardEvents();
}

function showSearch() {
  router.showPage('search');
  currentPage = 1;
  filteredImages = [...allImages];
  renderSearchResults();
  setupFilterEvents();
}

function showImage(params) {
  router.showPage('image');
  displayImageDetails(params.id);
}

function showDataset() {
  router.showPage('dataset');
  currentPage = 1;
  filteredImages = [...allImages];
  renderDataset();
  setupDatasetEvents();
}

function showAnalytics() {
  router.showPage('analytics');
  setTimeout(() => {
    renderCharts();
  }, 100);
}

function showArchitecture() {
  router.showPage('architecture');
}

function showApiDocs() {
  router.showPage('api-docs');
}

function showAbout() {
  router.showPage('about');
}

// Register Routes
router.register('', showHome);
router.register('home', showHome);
router.register('dashboard', showDashboard);
router.register('search', showSearch);
router.register('image', showImage);
router.register('dataset', showDataset);
router.register('analytics', showAnalytics);
router.register('architecture', showArchitecture);
router.register('api-docs', showApiDocs);
router.register('about', showAbout);

// Animate Stats
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(el => {
    const targetValue = parseInt(el.getAttribute('data-value'));
    const duration = 2000;
    const startTime = Date.now();

    function updateValue() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = Math.floor(progress * targetValue);
      el.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      }
    }

    updateValue();
  });
}

// Solar System Animation
function createSolarSystem() {
  const solarSystem = document.getElementById('solarSystem');
  solarSystem.innerHTML = '';

  // Create orbits
  const orbits = [
    { size: 240, delay: 10 },
    { size: 360, delay: 15 },
    { size: 500, delay: 20 }
  ];

  orbits.forEach(orbit => {
    const orbitDiv = document.createElement('div');
    orbitDiv.className = 'orbit';
    orbitDiv.style.width = orbit.size + 'px';
    orbitDiv.style.height = orbit.size + 'px';
    solarSystem.appendChild(orbitDiv);
  });

  // Create sun
  const sun = document.createElement('div');
  sun.className = 'planet sun';
  solarSystem.appendChild(sun);

  // Create planets
  const planets = ['mercury', 'venus', 'earth'];
  planets.forEach(planet => {
    const planetDiv = document.createElement('div');
    planetDiv.className = `planet ${planet}`;
    solarSystem.appendChild(planetDiv);
  });
}

// Upload Widget
function setupUploadWidget() {
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  const uploadPreview = document.getElementById('uploadPreview');

  uploadArea.addEventListener('click', () => fileInput.click());

  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.background = 'rgba(0, 240, 255, 0.1)';
  });

  uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.background = '';
  });

  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.background = '';
    handleFileUpload(e.dataTransfer.files);
  });

  fileInput.addEventListener('change', (e) => {
    handleFileUpload(e.target.files);
  });

  function handleFileUpload(files) {
    if (files.length > 0) {
      const file = files[0];
      const reader = new FileReader();

      reader.onload = (e) => {
        const img = document.createElement('img');
        img.src = e.target.result;
        img.classList.add('show');
        uploadPreview.innerHTML = '';
        uploadPreview.appendChild(img);
      };

      reader.readAsDataURL(file);
    }
  }
}

function setupDashboardEvents() {
  const startSearchBtn = document.getElementById('startSearchBtn');
  const cloudCoverSlider = document.getElementById('cloudCoverSlider');
  const cloudCoverValue = document.getElementById('cloudCoverValue');

  cloudCoverSlider.addEventListener('input', (e) => {
    cloudCoverValue.textContent = e.target.value + '%';
  });

  startSearchBtn.addEventListener('click', () => {
    router.navigate('search');
  });
}

// Search Results
function renderSearchResults() {
  const resultsGrid = document.getElementById('resultsGrid');
  const resultsCount = document.getElementById('resultsCount');
  
  const start = (currentPage - 1) * imagesPerPage;
  const end = start + imagesPerPage;
  const pageImages = filteredImages.slice(start, end);

  resultsCount.textContent = `Showing ${filteredImages.length} results`;
  resultsGrid.innerHTML = '';

  pageImages.forEach(image => {
    const card = createImageCard(image);
    resultsGrid.appendChild(card);
  });

  renderPagination();
}

function createImageCard(image) {
  const card = document.createElement('div');
  card.className = 'image-card';
  card.innerHTML = `
    <div class="image-card-image" style="background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(160, 32, 240, 0.1));"></div>
    <div class="image-card-content">
      <div class="image-card-title">${image.title}</div>
      <div class="image-card-meta">
        <span class="meta-badge">${image.sensor}</span>
        <span class="meta-badge">${image.landCover}</span>
      </div>
      <div class="similarity-score">
        <span>${(image.similarity * 100).toFixed(0)}%</span>
        <div class="similarity-bar">
          <div class="similarity-fill" style="width: ${image.similarity * 100}%;"></div>
        </div>
      </div>
    </div>
  `;

  card.addEventListener('click', () => {
    router.navigate('image', { id: image.id });
  });

  return card;
}

function renderPagination() {
  const totalPages = Math.ceil(filteredImages.length / imagesPerPage);
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pageNumbers = document.getElementById('pageNumbers');

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;

  pageNumbers.innerHTML = '';
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    if (i === currentPage) btn.classList.add('active');
    btn.textContent = i;
    btn.addEventListener('click', () => {
      currentPage = i;
      renderSearchResults();
    });
    pageNumbers.appendChild(btn);
  }

  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderSearchResults();
    }
  };

  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderSearchResults();
    }
  };
}

// Filters
function setupFilterEvents() {
  const applyBtn = document.getElementById('applyFiltersBtn');
  const resetBtn = document.getElementById('resetFiltersBtn');

  applyBtn.addEventListener('click', applyFilters);
  resetBtn.addEventListener('click', resetFilters);
}

function applyFilters() {
  const sensors = Array.from(document.querySelectorAll('input[name="sensor"]:checked')).map(el => el.value);
  const landCovers = Array.from(document.querySelectorAll('input[name="landcover"]:checked')).map(el => el.value);

  filteredImages = allImages.filter(img => {
    const sensorMatch = sensors.length === 0 || sensors.includes(img.sensor);
    const landCoverMatch = landCovers.length === 0 || landCovers.includes(img.landCover);
    return sensorMatch && landCoverMatch;
  });

  currentPage = 1;
  renderSearchResults();
}

function resetFilters() {
  document.querySelectorAll('.filter-checkbox').forEach(el => {
    el.checked = false;
  });
  filteredImages = [...allImages];
  currentPage = 1;
  renderSearchResults();
}

// Image Details
function displayImageDetails(imageId) {
  const image = allImages.find(img => img.id === imageId);
  if (!image) return;

  document.getElementById('imageTitle').textContent = image.title;
  document.getElementById('detailImage').src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23142030' width='100' height='100'/%3E%3Ctext x='50' y='50' font-size='12' fill='%2300F0FF' text-anchor='middle' dominant-baseline='middle'%3E${image.id}%3C/text%3E%3C/svg%3E`;
  document.getElementById('metaSensor').textContent = image.sensor;
  document.getElementById('metaCoordinates').textContent = image.coordinates;
  document.getElementById('metaDate').textContent = image.date;
  document.getElementById('metaCloudCover').textContent = `${image.cloudCover}%`;
  document.getElementById('metaResolution').textContent = image.resolution;
  document.getElementById('metaLandCover').textContent = image.landCover;

  // Render related images
  const relatedImages = document.getElementById('relatedImages');
  relatedImages.innerHTML = '';
  const related = allImages.filter(img => img.id !== imageId).slice(0, 4);
  related.forEach(img => {
    const relImg = document.createElement('div');
    relImg.className = 'related-image';
    relImg.innerHTML = `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23142030' width='100' height='100'/%3E%3C/svg%3E" alt="Related">`;
    relImg.addEventListener('click', () => {
      router.navigate('image', { id: img.id });
    });
    relatedImages.appendChild(relImg);
  });

  const backBtn = document.getElementById('backBtn');
  backBtn.addEventListener('click', () => {
    router.navigate('search');
  });
}

// Dataset
function renderDataset() {
  const datasetGrid = document.getElementById('datasetGrid');
  const start = (currentPage - 1) * imagesPerPage;
  const end = start + imagesPerPage;
  const pageImages = filteredImages.slice(start, end);

  datasetGrid.innerHTML = '';

  pageImages.forEach(image => {
    const item = document.createElement('div');
    item.className = 'dataset-item';
    item.innerHTML = `
      <div class="dataset-item-image" style="background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(160, 32, 240, 0.1));"></div>
      <div class="dataset-item-info">
        <div class="dataset-item-id">${image.id}</div>
        <div class="dataset-item-meta">
          <div><strong>Sensor:</strong> ${image.sensor}</div>
          <div><strong>Date:</strong> ${image.date}</div>
          <div><strong>Cloud:</strong> ${image.cloudCover}%</div>
        </div>
      </div>
    `;
    item.addEventListener('click', () => {
      router.navigate('image', { id: image.id });
    });
    datasetGrid.appendChild(item);
  });

  renderDatasetPagination();
}

function renderDatasetPagination() {
  const totalPages = Math.ceil(filteredImages.length / imagesPerPage);
  const prevBtn = document.getElementById('datasetPrevBtn');
  const nextBtn = document.getElementById('datasetNextBtn');
  const pageNumbers = document.getElementById('datasetPageNumbers');

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;

  pageNumbers.innerHTML = '';
  for (let i = 1; i <= Math.min(totalPages, 5); i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    if (i === currentPage) btn.classList.add('active');
    btn.textContent = i;
    btn.addEventListener('click', () => {
      currentPage = i;
      renderDataset();
    });
    pageNumbers.appendChild(btn);
  }

  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderDataset();
    }
  };

  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderDataset();
    }
  };
}

function setupDatasetEvents() {
  const searchInput = document.getElementById('datasetSearch');
  const sortSelect = document.getElementById('datasetSort');

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    filteredImages = allImages.filter(img =>
      img.title.toLowerCase().includes(query) ||
      img.sensor.toLowerCase().includes(query) ||
      img.coordinates.toLowerCase().includes(query) ||
      img.id.toLowerCase().includes(query)
    );
    currentPage = 1;
    renderDataset();
  });

  sortSelect.addEventListener('change', (e) => {
    const sortBy = e.target.value;
    if (sortBy === 'newest') {
      filteredImages.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'oldest') {
      filteredImages.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'lowest-cloud') {
      filteredImages.sort((a, b) => a.cloudCover - b.cloudCover);
    } else if (sortBy === 'highest-resolution') {
      const resolutionValue = { '5.8m': 5.8, '10m': 10, '30m': 30 };
      filteredImages.sort((a, b) => resolutionValue[a.resolution] - resolutionValue[b.resolution]);
    }
    currentPage = 1;
    renderDataset();
  });
}

// Charts
function renderCharts() {
  renderLineChart('responseTimeChart', [85, 87, 82, 89, 91, 86, 88, 87, 84, 89], 'Response Time');
  renderLineChart('queriesChart', [120, 135, 128, 145, 152, 140, 135, 142, 150, 148], 'Queries');
  renderBarChart('sensorChart', ['Sentinel-2', 'Landsat-8', 'Resourcesat-2'], [35, 40, 25], 'Sensor Usage');
  renderBarChart('accuracyChart', ['Recall', 'Precision', 'F1-Score'], [97, 94, 95.5], 'Accuracy');
}

function renderLineChart(canvasId, data, label) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  canvas.width = width;
  canvas.height = height;

  const padding = 40;
  const graphWidth = width - 2 * padding;
  const graphHeight = height - 2 * padding;

  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue || 1;

  // Draw grid
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = padding + (graphHeight / 5) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Draw line
  ctx.strokeStyle = '#00F0FF';
  ctx.lineWidth = 3;
  ctx.beginPath();

  data.forEach((value, index) => {
    const x = padding + (graphWidth / (data.length - 1)) * index;
    const normalizedValue = (value - minValue) / range;
    const y = padding + graphHeight - normalizedValue * graphHeight;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.stroke();

  // Draw points
  ctx.fillStyle = '#A020F0';
  data.forEach((value, index) => {
    const x = padding + (graphWidth / (data.length - 1)) * index;
    const normalizedValue = (value - minValue) / range;
    const y = padding + graphHeight - normalizedValue * graphHeight;

    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw axes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();

  // Draw labels
  ctx.fillStyle = 'rgba(224, 224, 224, 1)';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  for (let i = 0; i < data.length; i++) {
    const x = padding + (graphWidth / (data.length - 1)) * i;
    ctx.fillText(i + 1, x, height - padding + 20);
  }
}

function renderBarChart(canvasId, labels, data, title) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;
  canvas.width = width;
  canvas.height = height;

  const padding = 40;
  const graphWidth = width - 2 * padding;
  const graphHeight = height - 2 * padding;
  const barWidth = graphWidth / (labels.length * 2);

  const maxValue = Math.max(...data);

  // Draw background grid
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = padding + (graphHeight / 5) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Draw bars
  const colors = ['#00F0FF', '#A020F0', '#0066FF'];
  data.forEach((value, index) => {
    const barHeight = (value / maxValue) * graphHeight;
    const x = padding + (graphWidth / labels.length) * index + (graphWidth / labels.length - barWidth) / 2;
    const y = padding + graphHeight - barHeight;

    ctx.fillStyle = colors[index % colors.length];
    ctx.fillRect(x, y, barWidth, barHeight);

    // Draw label
    ctx.fillStyle = 'rgba(224, 224, 224, 1)';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(data[index], x + barWidth / 2, y - 5);

    // Draw x-axis label
    ctx.fillStyle = 'rgba(224, 224, 224, 1)';
    ctx.font = '12px sans-serif';
    ctx.fillText(labels[index], x + barWidth / 2, height - padding + 20);
  });

  // Draw axes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();
}

// Mobile Menu Toggle
function setupMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  router.init();
});
