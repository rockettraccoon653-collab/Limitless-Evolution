// main.js - Card Functionality

let currentEmployeeIndex = 2; // Default to Eric Lange

function initializeCard() {
  document.getElementById("ctaButton").href = cardData.website;
  createContactTiles();
  setupModal();
  renderEmployee(currentEmployeeIndex);
}

function createContactTiles() {
  const tilesContainer = document.getElementById("contactTiles");
  // Show first 3 contacts + Eric if not in first 3 + More
  const visibleIndices = [0, 1, 2]; // Brad, Danny, Eric
  const primaryIndex = 2; // Eric Lange

  let tilesHTML = visibleIndices.map(index => {
    const employee = cardData.employees[index];
    const isPrimary = index === primaryIndex;
    const isActive = index === currentEmployeeIndex;
    return `
      <div class="contact-tile ${isPrimary ? 'primary' : ''} ${isActive ? 'active' : ''}" data-index="${index}">
        <div class="contact-avatar">${getInitials(employee.name)}</div>
        <div class="contact-name">${employee.name}</div>
        <div class="contact-title">${employee.title}</div>
      </div>
    `;
  }).join('');

  tilesHTML += `
    <div class="contact-tile more" id="moreContactsTile">
      <div class="contact-avatar">+</div>
      <div class="contact-name">More</div>
      <div class="contact-title">Contacts</div>
    </div>
  `;

  tilesContainer.innerHTML = tilesHTML;

  // Add click listeners for tiles
  tilesContainer.querySelectorAll('.contact-tile:not(.more)').forEach(tile => {
    tile.addEventListener('click', (event) => {
      const newIndex = Number(event.currentTarget.dataset.index);
      selectEmployee(newIndex);
    });
  });

  // More contacts tile
  document.getElementById('moreContactsTile').addEventListener('click', openModal);
}

function setupModal() {
  const modal = document.getElementById('moreContactsModal');
  const closeBtn = document.getElementById('modalClose');

  closeBtn.addEventListener('click', closeModal);
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Populate modal contacts
  const modalContacts = document.getElementById('modalContacts');
  modalContacts.innerHTML = cardData.employees.map((employee, index) => `
    <div class="modal-contact" data-index="${index}">
      <div class="modal-avatar">${getInitials(employee.name)}</div>
      <div class="modal-name">${employee.name}</div>
      <div class="modal-title">${employee.title}</div>
    </div>
  `).join('');

  modalContacts.querySelectorAll('.modal-contact').forEach(contact => {
    contact.addEventListener('click', (event) => {
      const index = Number(event.currentTarget.dataset.index);
      selectEmployee(index);
      closeModal();
    });
  });
}

function openModal() {
  document.getElementById('moreContactsModal').style.display = 'block';
}

function closeModal() {
  document.getElementById('moreContactsModal').style.display = 'none';
}

function selectEmployee(index) {
  if (index !== currentEmployeeIndex) {
    // Update active tile
    document.querySelectorAll('.contact-tile').forEach(tile => tile.classList.remove('active'));
    const newTile = document.querySelector(`.contact-tile[data-index="${index}"]`);
    if (newTile) newTile.classList.add('active');

    // Add active feedback to card
    const scene = document.querySelector('.scene');
    scene.classList.add('card-active');
    setTimeout(() => scene.classList.remove('card-active'), 1000); // Remove after 1s

    currentEmployeeIndex = index;
    renderEmployee(currentEmployeeIndex);
  }
}

function getInitials(name) {
  return name.split(' ').map(word => word[0]).join('').toUpperCase();
}

function renderEmployee(index) {
  const employee = cardData.employees[index];
  const frontFace = document.getElementById('frontFace');
  const backFace = document.getElementById('backFace');
  const scene = document.querySelector('.scene');

  // Fade out
  scene.style.opacity = '0';
  scene.style.transform = 'scale(0.96)';

  setTimeout(() => {
    if (cardData.frontImage) {
      frontFace.style.backgroundImage = `url('${encodeURI(cardData.frontImage)}')`;
      frontFace.style.backgroundSize = 'cover';
      frontFace.style.backgroundPosition = 'center';
      frontFace.style.backgroundRepeat = 'no-repeat';
    } else {
      frontFace.style.backgroundImage = 'none';
    }

    if (employee.backImage) {
      backFace.style.backgroundImage = `url('${encodeURI(employee.backImage)}')`;
      backFace.style.backgroundSize = 'cover';
      backFace.style.backgroundPosition = 'center';
      backFace.style.backgroundRepeat = 'no-repeat';
    } else {
      backFace.style.backgroundImage = 'none';
    }

    // Fade in
    scene.style.opacity = '1';
    scene.style.transform = 'scale(1)';
  }, 280); // 0.28s duration
}

// Card pause/play animation functionality
const cardShell = document.getElementById("cardShell");
const card = document.getElementById("card");
let isPaused = false;

cardShell.addEventListener("click", () => {
  isPaused = !isPaused;
  card.classList.toggle("paused");
});

// Particle animation
function initializeParticles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let particles = [];
  const particleCount = 42;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: 0.8 + Math.random() * 1.8,
      alpha: 0.08 + Math.random() * 0.16
    };
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = canvas.width + 20;
      if (p.x > canvas.width + 20) p.x = -20;
      if (p.y < -20) p.y = canvas.height + 20;
      if (p.y > canvas.height + 20) p.y = -20;

      ctx.fillStyle = `rgba(74, 163, 255, ${p.alpha})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = "rgba(74, 163, 255, 0.35)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(animate);
  }

  resizeCanvas();
  initParticles();
  animate();

  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });
}

// Initialize everything
initializeCard();
initializeParticles();