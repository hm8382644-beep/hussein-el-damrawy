/* ==========================================================================
   Hussein Mohamed El-Damrawy — Interactive Portfolio Scripts
   ========================================================================== */

(function () {
  'use strict';

  /* --- Blueprint Detail Data --- */
  const blueprints = {
    'knowledge-assistant': {
      category: 'Research & Productivity',
      title: 'Executive Knowledge & Briefing Assistant',
      challenge:
        'Professionals often lose hours combing through long PDFs, meeting transcripts, email threads, and market notes before an important decision or presentation.',
      approach:
        'Design a structured context-engineering workflow that organizes source materials, extracts verifiable claims, highlights open risks, and produces concise one-page executive briefs with clear follow-up actions.',
      outcome:
        'Faster preparation cycles, clearer stakeholder alignment, and repeatable brief formatting where every key takeaway stays grounded in source material.',
      tags: ['Context Engineering', 'Executive Briefs', 'Synthesis', 'Source Grounding'],
    },
    'content-pipeline': {
      category: 'Workflow Automation',
      title: 'Structured Content & Documentation Pipeline',
      challenge:
        'Drafting recurring reports, proposals, SOPs, and professional communications from scratch drains focus and often leads to inconsistent tone or structure.',
      approach:
        'Combine reusable brand-voice instructions, modular prompt templates, and step-by-step review checklists so AI handles first drafts, formatting, and restructuring while humans shape strategy and final judgment.',
      outcome:
        'Dramatically lower turnaround time on recurring writing while keeping messaging sharp, accurate, and aligned with the author’s real voice.',
      tags: ['Workflow Automation', 'Prompt Templates', 'Tone Consistency', 'SOP Design'],
    },
    'prompt-framework': {
      category: 'AI Strategy',
      title: 'Reusable Prompt Library & Quality Framework',
      challenge:
        'Ad-hoc prompting delivers unpredictable results—great on one attempt, vague or inaccurate on the next—making AI hard to trust across day-to-day work.',
      approach:
        'Establish a role-based prompt architecture with explicit constraints, output schemas, edge-case checks, and simple evaluation rubrics so high-value workflows behave reliably every time.',
      outcome:
        'Consistent, auditable AI outputs that anyone on a team can run confidently without starting from a blank chat window.',
      tags: ['Prompt Architecture', 'Quality Assurance', 'Standardization', 'Enablement'],
    },
    'decision-support': {
      category: 'Research & Strategy',
      title: 'AI-Assisted Decision Support Workflow',
      challenge:
        'Complex business decisions require weighing trade-offs, spotting blind spots, and comparing competing options under tight time pressure.',
      approach:
        'Use structured multi-perspective AI reasoning—asking models to stress-test assumptions, map pros and cons, simulate counterarguments, and lay out clear criteria matrices before a final call is made.',
      outcome:
        'Stronger critical thinking, fewer blind spots, and better-documented decisions ready to share with partners or leadership.',
      tags: ['Decision Intelligence', 'Assumption Testing', 'Trade-off Analysis', 'Strategy'],
    },
  };

  /* --- Interactive Workflow Explorer Data --- */
  const workflows = {
    operations: {
      focus: 'Operations & Execution',
      headline: 'Turn repetitive manual processes into reliable AI-assisted flows.',
      steps: [
        {
          label: 'Step 01 · Input',
          title: 'Capture & Structure',
          desc: 'Standardize raw notes, spreadsheets, requests, or documents into clean, structured inputs so AI operates with clear context.',
        },
        {
          label: 'Step 02 · AI Layer',
          title: 'Draft, Classify & Route',
          desc: 'Apply constrained prompts and automation steps to summarize records, flag exceptions, draft responses, and prepare ready-to-use outputs.',
        },
        {
          label: 'Step 03 · Oversight',
          title: 'Human Verification',
          desc: 'Keep a fast, focused approval checkpoint on high-stakes items so accuracy, judgment, and accountability always stay human-led.',
        },
      ],
    },
    research: {
      focus: 'Research & Analysis',
      headline: 'Move from scattered information to structured clarity in minutes.',
      steps: [
        {
          label: 'Step 01 · Input',
          title: 'Gather Key Sources',
          desc: 'Collect reports, articles, competitive notes, or meeting records and frame the exact questions that matter most.',
        },
        {
          label: 'Step 02 · AI Layer',
          title: 'Synthesize & Compare',
          desc: 'Extract patterns, build side-by-side comparisons, surface contradictions, and organize findings into clean executive summaries.',
        },
        {
          label: 'Step 03 · Oversight',
          title: 'Verify & Decide',
          desc: 'Cross-check critical facts against original sources and turn the synthesized insight into concrete next steps.',
        },
      ],
    },
    content: {
      focus: 'Communication & Writing',
      headline: 'Produce sharper proposals, reports, and communications faster.',
      steps: [
        {
          label: 'Step 01 · Input',
          title: 'Define Audience & Intent',
          desc: 'Clarify core points, desired tone, target reader, and non-negotiable facts before generating a single paragraph.',
        },
        {
          label: 'Step 02 · AI Layer',
          title: 'Structure & Refine',
          desc: 'Build logical outlines, draft tailored versions for different channels, tighten clarity, and eliminate filler language.',
        },
        {
          label: 'Step 03 · Oversight',
          title: 'Voice & Polish',
          desc: 'Edit with personal perspective and domain nuance so the final message sounds unmistakably authentic and authoritative.',
        },
      ],
    },
    decision: {
      focus: 'Strategy & Decision Making',
      headline: 'Pressure-test ideas and uncover blind spots before committing.',
      steps: [
        {
          label: 'Step 01 · Input',
          title: 'Frame the Trade-Off',
          desc: 'Lay out goals, constraints, timeline, available options, and success criteria in a concise decision brief.',
        },
        {
          label: 'Step 02 · AI Layer',
          title: 'Stress-Test Scenarios',
          desc: 'Use AI as a critical thought partner to challenge assumptions, generate alternatives, and model best- and worst-case outcomes.',
        },
        {
          label: 'Step 03 · Oversight',
          title: 'Commit with Confidence',
          desc: 'Weigh human priorities and real-world context to choose the best path—backed by a crisp record of why it won.',
        },
      ],
    },
  };

  /* --- Header scroll state & active nav link --- */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    const offset = window.scrollY + 140;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + activeId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Mobile Menu --- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 780) closeMenu();
    });
  }

  /* --- Expertise Accordion --- */
  const expertiseItems = Array.from(document.querySelectorAll('.expertise-item'));
  expertiseItems.forEach((item) => {
    const trigger = item.querySelector('.expertise-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      expertiseItems.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.expertise-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --- Blueprint Filter --- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      workCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.hidden = !match;
      });
    });
  });

  /* --- Blueprint Modal --- */
  const modal = document.getElementById('blueprint-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalApproach = document.getElementById('modal-approach');
  const modalOutcome = document.getElementById('modal-outcome');
  const modalTags = document.getElementById('modal-tags');
  let lastFocused = null;

  function openModal(id) {
    const data = blueprints[id];
    if (!data || !modal) return;
    lastFocused = document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalChallenge.textContent = data.challenge;
    modalApproach.textContent = data.approach;
    modalOutcome.textContent = data.outcome;
    modalTags.innerHTML = data.tags
      .map((tag) => `<span class="modal-tag">${tag}</span>`)
      .join('');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  workCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.blueprint));
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  /* --- Interactive Workflow Explorer --- */
  const explorerTabs = Array.from(document.querySelectorAll('.explorer__tab'));
  const explorerFocus = document.getElementById('explorer-focus');
  const explorerHeadline = document.getElementById('explorer-headline');
  const explorerSteps = document.getElementById('explorer-steps');

  function renderWorkflow(key) {
    const wf = workflows[key];
    if (!wf || !explorerSteps) return;
    explorerFocus.textContent = wf.focus;
    explorerHeadline.textContent = wf.headline;
    explorerSteps.innerHTML = wf.steps
      .map(
        (step) => `
        <div class="flow-step">
          <div class="flow-step__label">${step.label}</div>
          <h4 class="flow-step__title">${step.title}</h4>
          <p class="flow-step__desc">${step.desc}</p>
        </div>`
      )
      .join('');
  }

  explorerTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      explorerTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderWorkflow(tab.dataset.workflow);
    });
  });

  /* --- Copy Contact Info --- */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        btn.textContent = 'Copied';
      }
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    });
  });

  /* --- Contact Form Validation & Email Draft --- */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (form && formStatus) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#contact-name').value.trim();
      const email = form.querySelector('#contact-email').value.trim();
      const topicEl = form.querySelector('#contact-topic');
      const topic = topicEl ? topicEl.options[topicEl.selectedIndex].text : 'Website Inquiry';
      const message = form.querySelector('#contact-message').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formStatus.className = 'form-status';
      if (!name || !emailOk || message.length < 10) {
        formStatus.textContent =
          'Please enter your name, a valid email address, and a brief message (at least 10 characters).';
        formStatus.classList.add('is-error');
        return;
      }

      const subject = encodeURIComponent(`${topic} — from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
      );
      const mailtoUrl = `mailto:hm8382644@gmail.com?subject=${subject}&body=${body}`;

      formStatus.innerHTML = '';
      const msgText = document.createTextNode(
        `Thank you, ${name}. Opening your email app to send this message to `
      );
      const mailLink = document.createElement('a');
      mailLink.href = mailtoUrl;
      mailLink.textContent = 'hm8382644@gmail.com';
      mailLink.style.fontWeight = '600';
      mailLink.style.textDecoration = 'underline';
      const suffix = document.createTextNode(
        '. If it does not open automatically, click the link to send directly.'
      );
      formStatus.appendChild(msgText);
      formStatus.appendChild(mailLink);
      formStatus.appendChild(suffix);
      formStatus.classList.add('is-success');

      window.location.href = mailtoUrl;
      form.reset();
    });
  }

  /* --- Scroll Reveal --- */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* --- Dynamic Year --- */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
