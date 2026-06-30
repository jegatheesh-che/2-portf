// script.js - Humble Portfolio Interactive Behaviors

// Project Data for modal views
const projectDetails = {
  apex: {
    title: "Apex Logistics Control",
    category: "Control Dashboard",
    client: "Apex Logistics LLC",
    timeline: "3 Weeks",
    tech: ["WebSockets", "Go", "TypeScript", "TailwindCSS"],
    description: "Apex Logistics Control is a production-grade operational console designed to track fleet telemetry in real time. We built a flat, shadow-free monitoring interface displaying live GPS telemetry, vehicle status indicators, and routing optimizations. By using canvas rendering and compact Bricolage Grotesque typography, we fit dense tables into clean columns that load instantly on field operator tablets.",
    features: [
      "Custom WebSockets data pipeline handling 10,000+ points/sec.",
      "High-contrast night-mode ready panel color spaces.",
      "Tactile Linen-colored cards mapping individual hub operations.",
      "Instant sorting and route recalculation widgets."
    ]
  },
  novus: {
    title: "Novus Customer Portal",
    category: "Client Portal",
    client: "Novus Capital Inc.",
    timeline: "4 Weeks",
    tech: ["React", "Node.js", "PostgreSQL", "SSO/SAML"],
    description: "Novus Client Portal offers secure user onboarding, statement generation, and advisor interaction for investment portfolios. We decoupled complex billing workflows into simple visual steps, framed inside Ash-colored content containers. With zero shadows and explicit 1px borders, the application reads clearly to clients looking for simplicity and confidence.",
    features: [
      "Secure SAML Single Sign-On and custom multi-tenant workspaces.",
      "Dynamic PDF invoice generator with printed-page styling.",
      "Real-time customer advisory text chat channel.",
      "Progressive form layouts for automated credit assessment."
    ]
  }
};

// Filterable Portfolio
document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    // Toggle active class
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const filter = pill.getAttribute('data-filter');
    document.querySelectorAll('.project-card').forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Interactive Project Details Modal
function openProjectModal(projectId) {
  const data = projectDetails[projectId];
  if (!data) return;

  const modalBody = document.getElementById('modal-body-content');
  
  modalBody.innerHTML = `
    <span class="eyebrow-badge" style="margin-bottom: var(--spacing-8); display: block;">${data.category}</span>
    <h2 class="font-heading-lg" style="color: var(--color-ink-black); margin-bottom: var(--spacing-24);">${data.title}<span class="text-orange">.</span></h2>
    
    <div style="display: grid; grid-template-columns: 1fr 2fr; gap: var(--spacing-40); margin-top: var(--spacing-32);">
      <!-- Sidebar Info -->
      <div style="display: flex; flex-direction: column; gap: var(--spacing-20); border-right: 1px solid var(--color-linen); padding-right: var(--spacing-24);">
        <div>
          <div style="font-family: var(--font-geist); font-size: var(--text-micro); text-transform: uppercase; color: var(--color-slate);">Client</div>
          <div style="font-family: var(--font-bricolage-grotesque); font-size: var(--text-body); font-weight: 600; color: var(--color-ink-black);">${data.client}</div>
        </div>
        <div>
          <div style="font-family: var(--font-geist); font-size: var(--text-micro); text-transform: uppercase; color: var(--color-slate);">Timeline</div>
          <div style="font-family: var(--font-bricolage-grotesque); font-size: var(--text-body); font-weight: 600; color: var(--color-ink-black);">${data.timeline}</div>
        </div>
        <div>
          <div style="font-family: var(--font-geist); font-size: var(--text-micro); text-transform: uppercase; color: var(--color-slate);">Tech Stack</div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;">
            ${data.tech.map(t => `<span class="project-tag" style="background-color: var(--color-ash); font-size: 11px;">${t}</span>`).join('')}
          </div>
        </div>
      </div>
      
      <!-- Main Content -->
      <div>
        <p style="font-family: var(--font-geist); font-size: var(--text-body-sm); color: var(--color-graphite); line-height: 1.6; margin-bottom: var(--spacing-24);">
          ${data.description}
        </p>
        
        <h4 class="font-subheading" style="color: var(--color-ink-black); margin-bottom: var(--spacing-12);">Core Implementations</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: var(--spacing-8);">
          ${data.features.map(f => `
            <li style="font-family: var(--font-geist); font-size: var(--text-body-sm); color: var(--color-graphite); display: flex; gap: var(--spacing-8); align-items: flex-start;">
              <span class="text-orange" style="font-weight: bold;">&bull;</span>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>
  `;

  const modal = document.getElementById('project-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.remove('open');
  document.body.style.overflow = 'auto';
}

// Estimator Logic
const estimatorItems = document.querySelectorAll('.selector-item');
estimatorItems.forEach(item => {
  item.addEventListener('click', () => {
    const group = item.getAttribute('data-group');
    
    // If single select for the group (like scope), remove others
    if (group === 'scope') {
      document.querySelectorAll(`.selector-item[data-group="${group}"]`).forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
    } else {
      // Toggle for multiselect integrations
      item.classList.toggle('selected');
    }
    
    calculateEstimate();
  });
});

function calculateEstimate() {
  let totalPrice = 0;
  let totalTime = 0;
  
  document.querySelectorAll('.selector-item.selected').forEach(item => {
    totalPrice += parseInt(item.getAttribute('data-price') || 0);
    totalTime += parseInt(item.getAttribute('data-time') || 0);
  });
  
  // Format price
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(totalPrice);
  
  document.getElementById('calc-price').innerText = formattedPrice;
  document.getElementById('calc-time').innerText = `${totalTime} Days`;
}

// Scroll active state updates for navigation
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${id}`) {
          a.classList.add('active');
        }
      });
    }
  });
});

// Run calculation initially
calculateEstimate();
