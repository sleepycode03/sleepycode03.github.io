(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const THEME_KEY = "portfolio-theme";
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const skillsGrid = document.getElementById("skills-grid");
  const projectsGrid = document.getElementById("projects-grid");
  const filterTabs = document.getElementById("project-filters");
  const experienceList = document.getElementById("experience-list");
  const footerYear = document.getElementById("footer-year");

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalMeta = document.getElementById("modal-meta");
  const modalShotsSection = document.getElementById("modal-shots-section");
  const modalShots = document.getElementById("modal-shots");
  const modalWorkflowSection = document.getElementById("modal-workflow-section");
  const modalWorkflow = document.getElementById("modal-workflow");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalFooter = document.getElementById("modal-footer");

  let activeFilter = "all";
  let lastFocusedEl = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initTheme() {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        window.localStorage.setItem(THEME_KEY, next);
      });
    }
  }

  function initNav() {
    if (!navToggle || !siteNav) return;

    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderSkills() {
    if (!skillsGrid) return;

    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
        <article class="card skill-group">
          <div class="skill-group-head">
            <h3>${escapeHtml(group.group)}</h3>
            <span class="skill-group-note">${escapeHtml(group.note)}</span>
          </div>
          <div class="tag-list">
            ${group.items
              .map((item) => {
                const tierClass =
                  item.level === "core"
                    ? "tag-primary"
                    : item.level === "learning"
                    ? "tag-learning"
                    : "";
                return `<span class="tag ${tierClass}">${escapeHtml(item.name)}</span>`;
              })
              .join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderProjects(filter) {
    if (!projectsGrid) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((project) => project.category === filter);

    projectsGrid.innerHTML = list
      .map((project) => {
        const visibleTags = project.stack.slice(0, 4);
        const repoLink = project.repoUrl
          ? `<a class="project-repo-link" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
          : "";

        return `
          <article class="card project-card" tabindex="0" role="button" data-project-id="${escapeHtml(project.id)}" aria-label="${escapeHtml(project.title)} 상세 보기">
            <div class="project-top">
              <span class="project-category">${escapeHtml(project.categoryLabel)}</span>
              <span class="project-period">${escapeHtml(project.period)}</span>
            </div>
            <div>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            </div>
            <div class="tag-list">
              ${visibleTags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span class="project-detail-cue">자세히 보기 →</span>
              ${repoLink}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderExperience() {
    if (!experienceList) return;

    experienceList.innerHTML = data.experiences
      .map((item) => {
        const linkHtml = item.url
          ? `<a class="timeline-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.urlLabel || item.url)} ↗</a>`
          : "";
        return `
        <article class="card timeline-item">
          <div class="timeline-period">${escapeHtml(item.period)}</div>
          <div class="timeline-content">
            <h3>${escapeHtml(item.title)}</h3>
            <div class="timeline-role">${escapeHtml(item.role)}</div>
            <p class="timeline-desc">${escapeHtml(item.desc)}</p>
            ${linkHtml}
          </div>
        </article>
      `;
      })
      .join("");
  }

  function openProjectModal(projectId) {
    const project = data.projects.find((item) => item.id === projectId);
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalMeta.innerHTML = `
      <div class="modal-meta-item">
        <strong>기간 / 구분</strong>
        <span>${escapeHtml(project.period)}</span>
      </div>
      <div class="modal-meta-item">
        <strong>담당 역할</strong>
        <span>${escapeHtml(project.role)}</span>
      </div>
    `;

    const shots = Array.isArray(project.screenshots) ? project.screenshots : [];
    if (modalShotsSection && modalShots) {
      if (shots.length > 0) {
        modalShots.innerHTML = shots
          .map(
            (shot) => `
            <a class="modal-shot" href="${escapeHtml(shot.src)}" target="_blank" rel="noopener noreferrer" title="새 탭에서 크게 보기">
              <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.label)}" loading="lazy" />
              <figcaption>${escapeHtml(shot.label)} ↗</figcaption>
            </a>
          `
          )
          .join("");
        modalShotsSection.hidden = false;
      } else {
        modalShots.innerHTML = "";
        modalShotsSection.hidden = true;
      }
    }

    const workflow = Array.isArray(project.workflow) ? project.workflow : [];
    if (modalWorkflowSection && modalWorkflow) {
      if (workflow.length > 0) {
        modalWorkflow.innerHTML = workflow
          .map((step) => `<li>${escapeHtml(step)}</li>`)
          .join("");
        modalWorkflowSection.hidden = false;
      } else {
        modalWorkflow.innerHTML = "";
        modalWorkflowSection.hidden = true;
      }
    }

    modalHighlights.innerHTML = project.highlights
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    modalTags.innerHTML = project.stack
      .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
      .join("");

    if (project.repoUrl) {
      modalFooter.innerHTML = `
        <a class="btn btn-primary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(project.repoLabel || "GitHub 저장소")} ↗
        </a>
      `;
    } else {
      modalFooter.innerHTML = `<span class="project-period">공개 저장소가 없는 실무 참여 프로젝트입니다.</span>`;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initProjectsInteraction() {
    if (filterTabs) {
      filterTabs.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        activeFilter = btn.dataset.filter || "all";

        filterTabs.querySelectorAll(".filter-btn").forEach((el) => {
          const selected = el === btn;
          el.classList.toggle("is-active", selected);
          el.setAttribute("aria-selected", String(selected));
        });

        renderProjects(activeFilter);
      });
    }

    if (projectsGrid) {
      projectsGrid.addEventListener("click", (event) => {
        if (event.target.closest(".project-repo-link")) return;
        const card = event.target.closest(".project-card");
        if (!card) return;
        openProjectModal(card.dataset.projectId);
      });

      projectsGrid.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.target.closest(".project-repo-link")) return;
        const card = event.target.closest(".project-card");
        if (!card) return;
        event.preventDefault();
        openProjectModal(card.dataset.projectId);
      });
    }

    if (modalClose) {
      modalClose.addEventListener("click", closeProjectModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeProjectModal();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeProjectModal();
      }
    });
  }

  function initFooter() {
    if (footerYear) {
      footerYear.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initNav();
  renderSkills();
  renderProjects(activeFilter);
  renderExperience();
  initProjectsInteraction();
  initFooter();
})();
