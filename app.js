// State Management
let state = {
  profile: {
    name: "",
    title: "",
    email: "",
    phone: "",
    website: "",
    github: "",
    linkedin: "",
    bio: ""
  },
  skills: {
    tech: "",
    soft: ""
  },
  experiences: [],
  projects: [],
  theme: "glassmorphism-dark",
  glowEnabled: true,
  avatarEnabled: true
};

// Generate Unique IDs for dynamic items
function generateId() {
  return 'id_' + Math.random().toString(36).substr(2, 9);
}

// Default Sample Data
const sampleData = {
  profile: {
    name: "Alex Rivera",
    title: "Lead Full-Stack Architect",
    email: "alex.rivera@dev.io",
    phone: "+1 (555) 234-5678",
    website: "https://rivera.codes",
    github: "github.com/arivera-codes",
    linkedin: "linkedin.com/in/alex-rivera-architect",
    bio: "Lead software engineer with 8+ years of experience designing scalable distributed web platforms and premium, interactive user interfaces. Passionate about clean code, performance profiling, and leading multi-disciplinary teams in product-driven startups."
  },
  skills: {
    tech: "TypeScript, React, Node.js, GraphQL, PostgreSQL, Next.js, Docker, Kubernetes, AWS, WebSockets",
    soft: "System Architecture, Technical Mentorship, Agile Scrum, CI/CD Design, Product Strategy"
  },
  experiences: [
    {
      id: "exp_1",
      title: "Principal Software Engineer",
      company: "Vortex Labs",
      period: "2023 - Present",
      description: "Spearheaded migration of monolithic core services into highly scalable microservices, improving API response times by 40%. Mentored a team of 6 engineers and established modern deployment practices using Docker and AWS."
    },
    {
      id: "exp_2",
      title: "Senior Full-Stack Developer",
      company: "HexaCorp Studio",
      period: "2020 - 2023",
      description: "Designed and built custom internal visualization dashboards utilizing React and GraphQL. Optimized database schema performance, lowering monthly RDS compute expenses by 25%."
    }
  ],
  projects: [
    {
      id: "proj_1",
      name: "Synergy Workspace Canvas",
      description: "An interactive, glassmorphic canvas collaboration app with real-time web socket sync. Designed with custom drag-and-drop state machines.",
      link: "https://synergy.rivera.codes",
      tech: "React, Node.js, Socket.io"
    },
    {
      id: "proj_2",
      name: "Aura Component Compiler",
      description: "A super-fast, light AST-based parser that pre-compiles design system components into performant CSS custom properties and web component bundles.",
      link: "https://github.com/arivera/aura-compiler",
      tech: "TypeScript, Rust, WASM"
    }
  ],
  theme: "glassmorphism-dark",
  glowEnabled: true,
  avatarEnabled: true
};

// DOM Elements
const elements = {
  // Navigation
  navBtns: document.querySelectorAll('.nav-btn'),
  sections: document.querySelectorAll('.form-section'),
  
  // Profile Inputs
  inputName: document.getElementById('input-name'),
  inputTitle: document.getElementById('input-title'),
  inputEmail: document.getElementById('input-email'),
  inputPhone: document.getElementById('input-phone'),
  inputWebsite: document.getElementById('input-website'),
  inputGithub: document.getElementById('input-github'),
  inputLinkedin: document.getElementById('input-linkedin'),
  inputBio: document.getElementById('input-bio'),

  // Skills Inputs
  inputSkillsTech: document.getElementById('input-skills-tech'),
  inputSkillsSoft: document.getElementById('input-skills-soft'),

  // Dynamic Lists Containers
  experienceList: document.getElementById('experience-list'),
  projectsList: document.getElementById('projects-list'),

  // Buttons
  btnAddExperience: document.getElementById('btn-add-experience'),
  btnAddProject: document.getElementById('btn-add-project'),
  btnLoadSample: document.getElementById('btn-load-sample'),
  btnReset: document.getElementById('btn-reset'),
  btnExportPdf: document.getElementById('btn-export-pdf'),

  // Toggles & Radios
  themeRadios: document.querySelectorAll('input[name="theme-select"]'),
  toggleGlow: document.getElementById('toggle-glow'),
  toggleAvatar: document.getElementById('toggle-avatar'),

  // Preview Outlets
  previewCard: document.getElementById('resume-preview'),
  previewName: document.getElementById('preview-name'),
  previewTitle: document.getElementById('preview-title'),
  previewBio: document.getElementById('preview-bio'),
  previewContact: document.getElementById('preview-contact'),
  previewSkillsTech: document.getElementById('preview-skills-tech'),
  previewSkillsSoft: document.getElementById('preview-skills-soft'),
  previewExperienceList: document.getElementById('preview-experience-list'),
  previewProjectsList: document.getElementById('preview-projects-list'),
  previewInitials: document.getElementById('preview-initials'),
  previewAvatarContainer: document.getElementById('preview-avatar-container'),

  // Background Glow elements
  glows: [
    document.getElementById('glow-1'),
    document.getElementById('glow-2'),
    document.getElementById('glow-3')
  ]
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupEventListeners();
  loadState();
});

// Setup Navigation Tabs
function setupNavigation() {
  elements.navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSectionId = btn.getAttribute('data-target');
      
      // Toggle active buttons
      elements.navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Toggle active sections
      elements.sections.forEach(sec => {
        if (sec.id === targetSectionId) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });
    });
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Profile inputs event listeners
  const profileInputs = [
    { input: elements.inputName, field: 'name' },
    { input: elements.inputTitle, field: 'title' },
    { input: elements.inputEmail, field: 'email' },
    { input: elements.inputPhone, field: 'phone' },
    { input: elements.inputWebsite, field: 'website' },
    { input: elements.inputGithub, field: 'github' },
    { input: elements.inputLinkedin, field: 'linkedin' },
    { input: elements.inputBio, field: 'bio' }
  ];

  profileInputs.forEach(item => {
    item.input.addEventListener('input', (e) => {
      state.profile[item.field] = e.target.value;
      updatePreview();
      saveStateToLocalStorage();
    });
  });

  // Skills inputs
  elements.inputSkillsTech.addEventListener('input', (e) => {
    state.skills.tech = e.target.value;
    updatePreview();
    saveStateToLocalStorage();
  });

  elements.inputSkillsSoft.addEventListener('input', (e) => {
    state.skills.soft = e.target.value;
    updatePreview();
    saveStateToLocalStorage();
  });

  // Dynamic Add Buttons
  elements.btnAddExperience.addEventListener('click', () => {
    const newExp = {
      id: generateId(),
      title: "",
      company: "",
      period: "",
      description: ""
    };
    state.experiences.push(newExp);
    renderExperienceInputs();
    updatePreview();
    saveStateToLocalStorage();
  });

  elements.btnAddProject.addEventListener('click', () => {
    const newProj = {
      id: generateId(),
      name: "",
      description: "",
      link: "",
      tech: ""
    };
    state.projects.push(newProj);
    renderProjectsInputs();
    updatePreview();
    saveStateToLocalStorage();
  });

  // Theme radios
  elements.themeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (e.target.checked) {
        state.theme = e.target.value;
        applyThemeClass(state.theme);
        updateGlowColors(state.theme);
        saveStateToLocalStorage();
      }
    });
  });

  // Toggles
  elements.toggleGlow.addEventListener('change', (e) => {
    state.glowEnabled = e.target.checked;
    updateGlowsVisibility(state.glowEnabled);
    saveStateToLocalStorage();
  });

  elements.toggleAvatar.addEventListener('change', (e) => {
    state.avatarEnabled = e.target.checked;
    updateAvatarVisibility(state.avatarEnabled);
    saveStateToLocalStorage();
  });

  // Actions
  elements.btnLoadSample.addEventListener('click', loadSampleData);
  elements.btnReset.addEventListener('click', resetData);
  elements.btnExportPdf.addEventListener('click', () => {
    window.print();
  });
}

// Render dynamic forms lists (Experience)
function renderExperienceInputs() {
  elements.experienceList.innerHTML = "";
  
  state.experiences.forEach((exp, index) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.id = exp.id;

    card.innerHTML = `
      <div class="item-card-header">
        <span class="item-card-title">Job #${index + 1}</span>
        <button type="button" class="btn-remove" data-type="experience" data-id="${exp.id}" title="Delete Job">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
      <div class="input-grid">
        <div class="input-group">
          <label>Job Title</label>
          <input type="text" class="exp-title" value="${exp.title || ''}" placeholder="e.g. Lead Engineer">
        </div>
        <div class="input-group">
          <label>Company</label>
          <input type="text" class="exp-company" value="${exp.company || ''}" placeholder="e.g. Acme Corp">
        </div>
        <div class="input-group full-width">
          <label>Employment Period</label>
          <input type="text" class="exp-period" value="${exp.period || ''}" placeholder="e.g. June 2021 - Present">
        </div>
        <div class="input-group full-width">
          <label>Description & Key Achievements</label>
          <textarea rows="3" class="exp-desc" placeholder="Details about what you achieved...">${exp.description || ''}</textarea>
        </div>
      </div>
    `;

    // Hook listeners
    const titleInput = card.querySelector('.exp-title');
    const companyInput = card.querySelector('.exp-company');
    const periodInput = card.querySelector('.exp-period');
    const descInput = card.querySelector('.exp-desc');
    const removeBtn = card.querySelector('.btn-remove');

    const updateExpState = () => {
      exp.title = titleInput.value;
      exp.company = companyInput.value;
      exp.period = periodInput.value;
      exp.description = descInput.value;
      updatePreview();
      saveStateToLocalStorage();
    };

    titleInput.addEventListener('input', updateExpState);
    companyInput.addEventListener('input', updateExpState);
    periodInput.addEventListener('input', updateExpState);
    descInput.addEventListener('input', updateExpState);

    removeBtn.addEventListener('click', () => {
      state.experiences = state.experiences.filter(item => item.id !== exp.id);
      renderExperienceInputs();
      updatePreview();
      saveStateToLocalStorage();
    });

    elements.experienceList.appendChild(card);
  });
}

// Render dynamic forms lists (Projects)
function renderProjectsInputs() {
  elements.projectsList.innerHTML = "";

  state.projects.forEach((proj, index) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.dataset.id = proj.id;

    card.innerHTML = `
      <div class="item-card-header">
        <span class="item-card-title">Project #${index + 1}</span>
        <button type="button" class="btn-remove" data-type="project" data-id="${proj.id}" title="Delete Project">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
      <div class="input-grid">
        <div class="input-group">
          <label>Project Name</label>
          <input type="text" class="proj-name" value="${proj.name || ''}" placeholder="e.g. Cloud Portal">
        </div>
        <div class="input-group">
          <label>Demo/Repo Link</label>
          <input type="url" class="proj-link" value="${proj.link || ''}" placeholder="https://...">
        </div>
        <div class="input-group full-width">
          <label>Tech Stack</label>
          <input type="text" class="proj-tech" value="${proj.tech || ''}" placeholder="e.g. Next.js, Tailwind">
        </div>
        <div class="input-group full-width">
          <label>Project Description</label>
          <textarea rows="2" class="proj-desc" placeholder="Brief summary of the project and your role...">${proj.description || ''}</textarea>
        </div>
      </div>
    `;

    // Hook listeners
    const nameInput = card.querySelector('.proj-name');
    const linkInput = card.querySelector('.proj-link');
    const techInput = card.querySelector('.proj-tech');
    const descInput = card.querySelector('.proj-desc');
    const removeBtn = card.querySelector('.btn-remove');

    const updateProjState = () => {
      proj.name = nameInput.value;
      proj.link = linkInput.value;
      proj.tech = techInput.value;
      proj.description = descInput.value;
      updatePreview();
      saveStateToLocalStorage();
    };

    nameInput.addEventListener('input', updateProjState);
    linkInput.addEventListener('input', updateProjState);
    techInput.addEventListener('input', updateProjState);
    descInput.addEventListener('input', updateProjState);

    removeBtn.addEventListener('click', () => {
      state.projects = state.projects.filter(item => item.id !== proj.id);
      renderProjectsInputs();
      updatePreview();
      saveStateToLocalStorage();
    });

    elements.projectsList.appendChild(card);
  });
}

// Update live preview panels
function updatePreview() {
  // Update Profile details
  elements.previewName.textContent = state.profile.name || "Your Name";
  elements.previewTitle.textContent = state.profile.title || "Professional Title";
  
  const initials = getInitials(state.profile.name);
  elements.previewInitials.textContent = initials || "AR";
  
  if (state.profile.bio) {
    elements.previewBio.textContent = state.profile.bio;
    document.getElementById('preview-section-bio').style.display = 'flex';
  } else {
    document.getElementById('preview-section-bio').style.display = 'none';
  }

  // Generate Contact Info
  let contactHtml = "";
  if (state.profile.email) {
    contactHtml += `<div class="contact-item"><i class="fa-regular fa-envelope"></i><a href="mailto:${state.profile.email}">${state.profile.email}</a></div>`;
  }
  if (state.profile.phone) {
    contactHtml += `<div class="contact-item"><i class="fa-solid fa-phone"></i><span>${state.profile.phone}</span></div>`;
  }
  if (state.profile.website) {
    const cleanWeb = state.profile.website.replace(/https?:\/\//, '');
    contactHtml += `<div class="contact-item"><i class="fa-solid fa-globe"></i><a href="${state.profile.website}" target="_blank">${cleanWeb}</a></div>`;
  }
  if (state.profile.github) {
    const cleanGit = state.profile.github.replace(/https?:\/\/(www\.)?github\.com\//, '');
    const fullGit = state.profile.github.includes('http') ? state.profile.github : `https://${state.profile.github}`;
    contactHtml += `<div class="contact-item"><i class="fa-brands fa-github"></i><a href="${fullGit}" target="_blank">${cleanGit}</a></div>`;
  }
  if (state.profile.linkedin) {
    const cleanIn = state.profile.linkedin.replace(/https?:\/\/(www\.)?linkedin\.com\/(in\/)?/, '');
    const fullIn = state.profile.linkedin.includes('http') ? state.profile.linkedin : `https://${state.profile.linkedin}`;
    contactHtml += `<div class="contact-item"><i class="fa-brands fa-linkedin"></i><a href="${fullIn}" target="_blank">${cleanIn}</a></div>`;
  }
  elements.previewContact.innerHTML = contactHtml;

  // Render Technical Skills Tags
  if (state.skills.tech) {
    const tags = state.skills.tech.split(',').map(s => s.trim()).filter(s => s.length > 0);
    elements.previewSkillsTech.innerHTML = tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    elements.previewSkillsTech.closest('.skills-block').style.display = 'flex';
  } else {
    elements.previewSkillsTech.closest('.skills-block').style.display = 'none';
  }

  // Render Soft Skills Tags
  if (state.skills.soft) {
    const tags = state.skills.soft.split(',').map(s => s.trim()).filter(s => s.length > 0);
    elements.previewSkillsSoft.innerHTML = tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    document.getElementById('skills-soft-container').style.display = 'flex';
  } else {
    document.getElementById('skills-soft-container').style.display = 'none';
  }

  // Hide general skills section if both are empty
  if (!state.skills.tech && !state.skills.soft) {
    document.getElementById('preview-section-skills').style.display = 'none';
  } else {
    document.getElementById('preview-section-skills').style.display = 'flex';
  }

  // Render Experiences
  if (state.experiences.length > 0) {
    document.getElementById('preview-section-experience').style.display = 'flex';
    elements.previewExperienceList.innerHTML = state.experiences.map(exp => {
      // Don't show empty items
      if (!exp.title && !exp.company && !exp.period && !exp.description) return '';
      return `
        <div class="timeline-item">
          <div class="timeline-header">
            <h4>${exp.title || 'Job Title'}</h4>
            <span class="timeline-period">${exp.period || 'Employment Period'}</span>
          </div>
          <div class="timeline-company">${exp.company || 'Company'}</div>
          ${exp.description ? `<p class="timeline-desc">${exp.description}</p>` : ''}
        </div>
      `;
    }).join('');
  } else {
    document.getElementById('preview-section-experience').style.display = 'none';
  }

  // Render Projects
  if (state.projects.length > 0) {
    document.getElementById('preview-section-projects').style.display = 'flex';
    elements.previewProjectsList.innerHTML = state.projects.map(proj => {
      if (!proj.name && !proj.description && !proj.link && !proj.tech) return '';
      
      let linkHtml = "";
      if (proj.link) {
        const cleanLink = proj.link.replace(/https?:\/\/(www\.)?/, '');
        linkHtml = `<a href="${proj.link}" target="_blank" class="project-link">${cleanLink} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
      }

      let tagsHtml = "";
      if (proj.tech) {
        tagsHtml = `<div class="tags-container" style="margin-top: 6px;">` + 
          proj.tech.split(',').map(t => `<span class="tag" style="font-size:0.7rem; padding: 2px 6px;">${t.trim()}</span>`).join('') + 
          `</div>`;
      }

      return `
        <div class="project-card">
          <div class="project-card-header">
            <h4>${proj.name || 'Project Name'}</h4>
            ${linkHtml}
          </div>
          ${proj.description ? `<p class="project-desc">${proj.description}</p>` : ''}
          ${tagsHtml}
        </div>
      `;
    }).join('');
  } else {
    document.getElementById('preview-section-projects').style.display = 'none';
  }
}

// Helpers
function getInitials(name) {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function applyThemeClass(themeName) {
  // Remove existing themes
  elements.previewCard.className = "resume-card-container";
  // Add new theme
  elements.previewCard.classList.add(`theme-${themeName}`);
}

function updateGlowsVisibility(enabled) {
  elements.glows.forEach(glow => {
    if (enabled) {
      glow.style.display = 'block';
    } else {
      glow.style.display = 'none';
    }
  });
}

function updateAvatarVisibility(enabled) {
  if (enabled) {
    elements.previewAvatarContainer.classList.remove('hidden');
  } else {
    elements.previewAvatarContainer.classList.add('hidden');
  }
}

function updateGlowColors(themeName) {
  // Adjust background glow colors dynamically based on selected theme
  const rootGlow1 = elements.glows[0];
  const rootGlow2 = elements.glows[1];
  const rootGlow3 = elements.glows[2];

  if (!rootGlow1 || !rootGlow2 || !rootGlow3) return;

  switch(themeName) {
    case 'cyberpunk':
      rootGlow1.style.background = 'radial-gradient(circle, rgba(0, 246, 255, 0.5) 0%, rgba(11, 12, 16, 0) 70%)';
      rootGlow2.style.background = 'radial-gradient(circle, rgba(255, 0, 127, 0.4) 0%, rgba(11, 12, 16, 0) 70%)';
      rootGlow3.style.background = 'radial-gradient(circle, rgba(0, 246, 255, 0.25) 0%, rgba(11, 12, 16, 0) 70%)';
      break;
    case 'sleek-slate':
      rootGlow1.style.background = 'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, rgba(15, 23, 42, 0) 70%)';
      rootGlow2.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(15, 23, 42, 0) 70%)';
      rootGlow3.style.background = 'radial-gradient(circle, rgba(51, 65, 85, 0.2) 0%, rgba(15, 23, 42, 0) 70%)';
      break;
    case 'minimalist-light':
      rootGlow1.style.background = 'radial-gradient(circle, rgba(148, 163, 184, 0.15) 0%, rgba(248, 250, 252, 0) 70%)';
      rootGlow2.style.background = 'radial-gradient(circle, rgba(203, 213, 225, 0.1) 0%, rgba(248, 250, 252, 0) 70%)';
      rootGlow3.style.background = 'radial-gradient(circle, rgba(71, 85, 105, 0.05) 0%, rgba(248, 250, 252, 0) 70%)';
      break;
    case 'glassmorphism-dark':
    default:
      rootGlow1.style.background = 'radial-gradient(circle, rgba(192, 132, 252, 0.6) 0%, rgba(99, 102, 241, 0.3) 70%)';
      rootGlow2.style.background = 'radial-gradient(circle, rgba(244, 114, 182, 0.5) 0%, rgba(139, 92, 246, 0.25) 70%)';
      rootGlow3.style.background = 'radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, rgba(30, 41, 59, 0.1) 70%)';
      break;
  }
}

// Load state from inputs into local storage
function saveStateToLocalStorage() {
  localStorage.setItem('aura_portfolio_state', JSON.stringify(state));
}

// Load data into state and inputs
function loadState() {
  const stored = localStorage.getItem('aura_portfolio_state');
  if (stored) {
    try {
      state = JSON.parse(stored);
    } catch(e) {
      console.error("Failed to parse stored state. Loading default.", e);
      state = sampleData;
    }
  } else {
    // Fresh start: load sample data to wow the user
    state = sampleData;
  }

  // Populate static fields in form
  elements.inputName.value = state.profile.name || "";
  elements.inputTitle.value = state.profile.title || "";
  elements.inputEmail.value = state.profile.email || "";
  elements.inputPhone.value = state.profile.phone || "";
  elements.inputWebsite.value = state.profile.website || "";
  elements.inputGithub.value = state.profile.github || "";
  elements.inputLinkedin.value = state.profile.linkedin || "";
  elements.inputBio.value = state.profile.bio || "";

  elements.inputSkillsTech.value = state.skills.tech || "";
  elements.inputSkillsSoft.value = state.skills.soft || "";

  // Set theme selector
  elements.themeRadios.forEach(radio => {
    if (radio.value === state.theme) {
      radio.checked = true;
    } else {
      radio.checked = false;
    }
  });

  // Set toggles
  elements.toggleGlow.checked = state.glowEnabled !== false;
  elements.toggleAvatar.checked = state.avatarEnabled !== false;

  // Apply theme & toggle states
  applyThemeClass(state.theme);
  updateGlowColors(state.theme);
  updateGlowsVisibility(state.glowEnabled);
  updateAvatarVisibility(state.avatarEnabled);

  // Render dynamic items lists
  renderExperienceInputs();
  renderProjectsInputs();

  // Run update preview
  updatePreview();
}

// Load Sample Data Action
function loadSampleData() {
  state = JSON.parse(JSON.stringify(sampleData));
  
  // Update form inputs to match sample data
  elements.inputName.value = state.profile.name;
  elements.inputTitle.value = state.profile.title;
  elements.inputEmail.value = state.profile.email;
  elements.inputPhone.value = state.profile.phone;
  elements.inputWebsite.value = state.profile.website;
  elements.inputGithub.value = state.profile.github;
  elements.inputLinkedin.value = state.profile.linkedin;
  elements.inputBio.value = state.profile.bio;
  elements.inputSkillsTech.value = state.skills.tech;
  elements.inputSkillsSoft.value = state.skills.soft;

  elements.themeRadios.forEach(radio => {
    if (radio.value === state.theme) {
      radio.checked = true;
    }
  });
  elements.toggleGlow.checked = state.glowEnabled;
  elements.toggleAvatar.checked = state.avatarEnabled;

  applyThemeClass(state.theme);
  updateGlowColors(state.theme);
  updateGlowsVisibility(state.glowEnabled);
  updateAvatarVisibility(state.avatarEnabled);

  renderExperienceInputs();
  renderProjectsInputs();
  updatePreview();
  saveStateToLocalStorage();
}

// Reset Data Action
function resetData() {
  if (confirm("Are you sure you want to reset all your data? This cannot be undone.")) {
    state = {
      profile: { name: "", title: "", email: "", phone: "", website: "", github: "", linkedin: "", bio: "" },
      skills: { tech: "", soft: "" },
      experiences: [],
      projects: [],
      theme: "glassmorphism-dark",
      glowEnabled: true,
      avatarEnabled: true
    };

    elements.inputName.value = "";
    elements.inputTitle.value = "";
    elements.inputEmail.value = "";
    elements.inputPhone.value = "";
    elements.inputWebsite.value = "";
    elements.inputGithub.value = "";
    elements.inputLinkedin.value = "";
    elements.inputBio.value = "";
    elements.inputSkillsTech.value = "";
    elements.inputSkillsSoft.value = "";

    elements.themeRadios.forEach(radio => {
      if (radio.value === 'glassmorphism-dark') {
        radio.checked = true;
      }
    });
    elements.toggleGlow.checked = true;
    elements.toggleAvatar.checked = true;

    applyThemeClass('glassmorphism-dark');
    updateGlowColors('glassmorphism-dark');
    updateGlowsVisibility(true);
    updateAvatarVisibility(true);

    renderExperienceInputs();
    renderProjectsInputs();
    updatePreview();
    saveStateToLocalStorage();
  }
}
