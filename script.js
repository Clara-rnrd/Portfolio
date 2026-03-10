    /* ── Données compétences ── */
    const DI = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
    const SKILLS = [
      {
        cat: 'Langages',
        items: [
          { name: 'HTML',       logo: `${DI}/html5/html5-original.svg`          },
          { name: 'CSS',        logo: `${DI}/css3/css3-original.svg`             },
          { name: 'JavaScript', logo: `${DI}/javascript/javascript-original.svg` },
          { name: 'PHP',        logo: `${DI}/php/php-original.svg`               },
          { name: 'SQL',        logo: `${DI}/mysql/mysql-original.svg`           },
          { name: 'Python',     logo: `${DI}/python/python-original.svg`         },
          { name: 'Kotlin',     logo: `${DI}/kotlin/kotlin-original.svg`         },
          { name: 'Golang',     logo: `${DI}/go/go-original.svg`                 },
        ]
      },
      {
        cat: 'Frameworks & bibliothèques',
        items: [
          { name: 'Node.js',         logo: `${DI}/nodejs/nodejs-original.svg`                   },
          { name: 'CodeIgniter',     logo: `${DI}/codeigniter/codeigniter-plain.svg`             },
          { name: 'JavaFX',          logo: `${DI}/java/java-original.svg`                        },
          { name: 'Jetpack Compose', logo: `${DI}/jetpackcompose/jetpackcompose-original.svg`    },
        ]
      },
      {
        cat: 'Outils',
        items: [
          { name: 'Git',            logo: `${DI}/git/git-original.svg`                     },
          { name: 'GitHub',         logo: `${DI}/github/github-original.svg`               },
          { name: 'GitLab',         logo: `${DI}/gitlab/gitlab-original.svg`               },
          { name: 'VS Code',        logo: `${DI}/vscode/vscode-original.svg`               },
          { name: 'IntelliJ',       logo: `${DI}/intellij/intellij-original.svg`           },
          { name: 'WebStorm',       logo: `${DI}/webstorm/webstorm-original.svg`           },
          { name: 'Android Studio', logo: `${DI}/androidstudio/androidstudio-original.svg` },
          { name: 'Canva',          logo: `${DI}/canva/canva-original.svg`                 },
        ]
      },
      {
        cat: 'Systèmes',
        items: [
          { name: 'Linux',   logo: `${DI}/linux/linux-original.svg`         },
          { name: 'Fedora',  logo: `${DI}/fedora/fedora-original.svg`       },
          { name: 'Windows', logo: `${DI}/windows11/windows11-original.svg` },
        ]
      },
    ];

    /* ── Données projets ── */
    const GH = 'https://github.com/Clara-rnrd';
    const PROJECTS = [
      {
        title: 'Site e-commerce',
        badge: 'IUT · Projet académique',
        type: 'academic',
        desc: 'Développement complet d\'un site e-commerce avec gestion des produits, panier et commandes.',
        tags: ['PHP - Code Igniter', 'HTML', 'CSS', 'MySQL'],
      },
      {
        title: 'Jeu "Qui est-ce ?"',
        badge: 'IUT · Projet académique',
        type: 'academic',
        desc: 'Implémentation du jeu de société classique en version numérique, avec logique de jeu et interface graphique.',
        tags: ['Kotlin', 'JavaFX'],
        github: `${GH}/Jeu-qui-est-ce-SAE-S2`,
      },
      {
        title: 'Jeu avec quadtree',
        badge: 'IUT · Projet académique',
        type: 'academic',
        desc: 'Jeu utilisant une structure de données quadtree pour la détection de collisions et la gestion de l\'espace.',
        tags: ['Golang'],
        github: `${GH}/Jeu-quadtree-S1`,
      },
      {
        title: 'Coffee Shop — Intégration',
        badge: 'IUT · Projet académique',
        type: 'academic',
        desc: 'Intégration HTML/CSS d\'un site e-commerce (coffee shop) responsive à partir d\'une maquette, sans back-end.',
        tags: ['HTML', 'CSS'],
        github: `${GH}/SAE1-Site_coffee_shop`,
      },
      {
        title: 'App gestion de bibliothèque',
        badge: 'Projet personnel · En cours',
        type: 'personal',
        desc: 'Application mobile de gestion de bibliothèque personnelle — en cours de conception et développement.',
        tags: ['Kotlin Compose'],
      },
    ];

    /* ── Génération des skills ── */
    const grid = document.getElementById('skills-grid');
    let cardIndex = 0;
    SKILLS.forEach(category => {
      const section = document.createElement('div');
      section.className = 'skills-category reveal';
      const label = document.createElement('p');
      label.className = 'skills-cat-label';
      label.textContent = category.cat;
      const catGrid = document.createElement('div');
      catGrid.className = 'skills-cat-grid';
      category.items.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.style.transitionDelay = `${cardIndex * 0.05}s`;
        card.innerHTML = `
          <div class="skill-icon"><img src="${skill.logo}" alt="${skill.name}" /></div>
          <div class="skill-name">${skill.name}</div>
        `;
        catGrid.appendChild(card);
        cardIndex++;
      });
      section.appendChild(label);
      section.appendChild(catGrid);
      grid.appendChild(section);
    });

    /* ── Génération des projets ── */
    const projGrid = document.getElementById('projects-grid');
    PROJECTS.forEach((proj, i) => {
      const card = document.createElement('div');
      card.className = `project-card reveal${proj.type === 'personal' ? ' personal' : ''}`;
      card.style.transitionDelay = `${i * 0.08}s`;
      const tagHTML = proj.tags.map(t => `<span class="tag">${t}</span>`).join('');
      const ghBtn = proj.github
        ? `<a href="${proj.github}" target="_blank" rel="noopener" class="project-gh">
             <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
             Voir sur GitHub
           </a>`
        : '';
      card.innerHTML = `
        <div class="project-stripe"></div>
        <div class="project-body">
          <span class="project-badge">${proj.badge}</span>
          <div class="project-title">${proj.title}</div>
          <div class="project-desc">${proj.desc}</div>
          <div class="project-footer">
            <div class="project-tags">${tagHTML}</div>
            ${ghBtn}
          </div>
        </div>
      `;
      projGrid.appendChild(card);
    });

    /* ── Particules hero ── */
    const particleContainer = document.getElementById('particles');
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 60 + 20;
      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        animation-duration: ${Math.random() * 15 + 10}s;
        animation-delay: ${Math.random() * 10}s;
      `;
      particleContainer.appendChild(p);
    }

    /* ── Nav au scroll ── */
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    /* ── Hamburger ── */
    const hamburger   = document.getElementById('hamburger');
    const mobileMenu  = document.getElementById('mobile-menu');
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // Fermer le menu au clic sur un lien
    mobileMenu.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    /* ── Section active dans la nav ── */
    const navLinks   = document.querySelectorAll('.nav-links a[data-section], .mobile-menu a[data-section]');
    const sections   = document.querySelectorAll('section[id]');
    const sectionObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.dataset.section === id);
        });
      });
    }, { threshold: 0.35 });
    sections.forEach(s => sectionObs.observe(s));

    /* ── Intersection Observer (révélation + skill bars) ── */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    /* ── Smooth scroll pour les ancres ── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });
