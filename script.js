(() => {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const langToggles = document.querySelectorAll('.lang-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const nav = document.querySelector('.site-nav');
  const profileImage = document.getElementById('profile-image');
  const profileFrame = document.querySelector('.profile-frame');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky Header Scroll Transition (Optimized with requestAnimationFrame)
  if (header) {
    let isScrolled = false;
    let ticking = false;

    const updateHeader = () => {
      const shouldBeScrolled = window.scrollY > 15;
      if (shouldBeScrolled !== isScrolled) {
        isScrolled = shouldBeScrolled;
        header.classList.toggle('is-scrolled', isScrolled);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateHeader();
  }

  // Synchronized Theme Toggle (Light / Dark)
  const setTheme = (theme) => {
    const isLight = theme === 'light';
    const isArabic = document.documentElement.lang === 'ar';
    body.classList.toggle('light-mode', isLight);
    themeToggles.forEach((t) => {
      const icon = t.querySelector('.theme-icon');
      if (icon) icon.textContent = isLight ? '☾' : '☀';
      const text = t.querySelector('.theme-text');
      if (text) text.textContent = isLight ? (isArabic ? 'فاتح' : 'Light') : (isArabic ? 'داكن' : 'Dark');
      t.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#DAF1DE' : '#051F20');
  };

  const savedTheme = localStorage.getItem('omar-theme');
  if (savedTheme) setTheme(savedTheme);

  themeToggles.forEach((t) => {
    t.addEventListener('click', function (e) {
      // Immediate blur to prevent sticking in :focus/:hover on mobile touch screens
      if (this && typeof this.blur === 'function') this.blur();
      if (t && typeof t.blur === 'function') t.blur();
      if (e && e.currentTarget && typeof e.currentTarget.blur === 'function') e.currentTarget.blur();
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }

      // Trigger temporary 400ms themePulse animation, then remove and blur
      themeToggles.forEach((btn) => {
        btn.classList.remove('theme-pulse', 'theme-pop', 'is-animating');
        void btn.offsetWidth;
        btn.classList.add('theme-pulse', 'theme-pop', 'is-animating');
        setTimeout(() => {
          btn.classList.remove('theme-pulse', 'theme-pop', 'is-animating');
          if (typeof btn.blur === 'function') btn.blur();
        }, 400);
      });

      const nextTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
      localStorage.setItem('omar-theme', nextTheme);

      // Smooth Page Theme Morphing Transition (View Transitions API or CSS transitions)
      if (document.startViewTransition) {
        document.startViewTransition(() => {
          setTheme(nextTheme);
        });
      } else {
        setTheme(nextTheme);
      }
    });
  });

  // Mobile Menu Overlay Drawer
  const setMobileMenu = (isOpen) => {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    body.classList.toggle('menu-open', isOpen);
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    }
    if (typeof syncLenisScrollState === 'function') {
      syncLenisScrollState();
    }
  };

  if (menuButton) {
    menuButton.addEventListener('click', () => {
      const isOpen = mobileMenu && mobileMenu.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });
  }

  document.querySelectorAll('[data-close-menu]').forEach((el) => {
    el.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) {
      setMobileMenu(false);
      if (menuButton) menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 700 && mobileMenu && mobileMenu.classList.contains('is-open')) {
      setMobileMenu(false);
    }
  });

  // Complete Bilingual Translation System (EN / AR)
  const i18n = {
    en: {
    "nav-home": "Home",
    "nav-about": "About",
    "nav-skills": "Skills",
    "nav-education": "Education",
    "nav-projects": "Projects",
    "nav-services": "Services",
    "nav-certificates": "Certificates",
    "nav-contact": "Contact",
    "toggle-lang": "Lang: <strong class=\"lang-text\">AR</strong>",
    "toggle-theme": "Theme: <strong class=\"theme-text\">Dark</strong>",
    "hero-status": "Open to internships & freelance projects",
    "hero-greeting": "Hello, I’m",
    "hero-name-first": "Omar",
    "hero-name-last": "Ebied.",
    "hero-role": "Data Engineer | Analytics & Automation",
    "hero-usp": "I build data pipelines, automate reporting and turn spreadsheets into Power BI dashboards that help teams decide what to do next.",
    "hero-cta-work": "View My Work",
    "hero-cta-cv": "Download CV",
    "bi-featured": "Power BI Dashboards ($25+)",
    "bi-title": "Interactive Business Dashboards",
    "bi-desc": "Turn your Excel files into a sales dashboard. Try the café demo to compare branches and see how reducing waste changes profit.",
    "bi-order-label": "Review my order",
    "hero-cta-contact": "Contact Me",
    "hero-location": "<i>⌖</i> Cairo, Egypt",
    "hero-grad": "<i>◈</i> HNU • Class of 2028",
    "chip-data": "DATA",
    "chip-sec": "SQL",
    "hero-scroll": "<span>SCROLL</span><span>TO</span><span>EXPLORE</span>",
    "about-num": "01",
    "about-label": "About me",
    "about-greeting": "Hi, I'm Omar Ebied",
    "about-hook": "I check the data <em>behind the chart.</em>",
    "about-title": "Building the bridge between <em>raw data</em>, strategic insights, and secure systems.",
    "about-p1": "I’m Omar, a Computer Science and Information Technology student at Helwan National University in Cairo, graduating in 2028. I’m focusing on data engineering through the Microsoft Data Engineer track at DEPI.",
    "about-p2": "For Nabd Masr, I designed the Azure SQL tables and views behind a traffic dashboard. For our banking project, I wrote checks that matched over a million transactions to the warehouse. My cybersecurity training at NTI also shaped how I think about access to data.",
    "about-link": "My education &amp; certificates",
    "qi-badge": "Quick Info",
    "qi-name-lbl": "Name",
    "qi-name-val": "Omar Ebied",
    "qi-track-lbl": "Track",
    "qi-track-val": "Data Engineering & Analytics",
    "qi-email-lbl": "Email",
    "qi-location-lbl": "Location",
    "qi-location-val": "Cairo, Egypt",
    "qi-education-lbl": "Education",
    "qi-education-val": "Helwan National University (CSIT)",
    "qi-contact-btn": "Get In Touch",

    "edu-num": "02",
    "edu-label": "Education &amp; Certificates",
    "edu-kicker": "2024 — 2028 <span>•</span> Cairo, Egypt",
    "edu-degree": "Bachelor of Computer Science &amp; Information Technology <span>(CSIT)</span>",
    "edu-school": 'Helwan National University <span class="abbr">HNU</span>',
    "edu-cw-title": "Selected coursework",
    "edu-cw-db": "Database Systems",
    "edu-cw-algo": "Algorithms",
    "edu-cw-prog": "Programming",
    "edu-cw-net": "Networks",
    "edu-cw-os": "Operating Systems",
    "cert-sec-kicker": "Verified Credentials &amp; Certifications",
    "cert-sec-title": "Professional Certifications",
    "cert-view-img": "Click to View Image",
    "cert-view-btn": "View Certificate",
    "cert-verify-btn": "Verify Online",
    "cert-cred-id-lbl": "Credential ID:",
    "cert-learner-lbl": "Credential:",
    "cert-sql-basic-kicker": "HackerRank <span>•</span> October 2026",
    "cert-sql-basic-title": "SQL (Basic)",
    "cert-sql-basic-desc": "Covers fundamental relational database operations including query structure, joins, filtering, aggregations, and data retrieval.",
    "cert-sql-adv-kicker": "HackerRank <span>•</span> October 2026",
    "cert-sql-adv-title": "SQL (Advanced)",
    "cert-sql-adv-desc": "Covers advanced SQL queries, window functions, recursive CTEs, subquery optimization, and complex relational modeling.",
    "cert-kaggle-kicker": "Kaggle <span>•</span> Verified Credential",
    "cert-py-title": "Python",
    "cert-py-desc": "Demonstrates core Python programming competency: syntax, variable types, functions, booleans, conditionals, lists, loops, and external libraries.",
    "cert-pandas-title": "Pandas",
    "cert-pandas-desc": "Hands-on data manipulation and analysis using Pandas: DataFrame indexing, grouping, sorting, summary functions, and handling missing values.",
    "cert-nti-kicker": "National Telecommunication Institute <span>•</span> Sep 2025",
    "cert-nti-title": "NTI Cybersecurity Certification",
    "cert-nti-desc": "60 technical hours of practical training in network defense, reconnaissance, traffic packet analysis, and security fundamentals.",
    "cert-nti-physical-tag": "◈ Physical Certificate",
    "cert-nti-view-btn": "View Physical Certificate",
    "cert-nti-no-link": "(No online link required)",
    "skills-num": "03",
    "skills-label": "Skills",
    "skills-title": "A practical, <em>growing toolkit.</em>",
    "skills-sub": "Pick a tool to see where I used it or how I learned it.",

    "cat-g1-badge": "Group 01",
    "cat-g1-title": "Programming Languages",
    "cat-g1-desc": "Foundational, system, and web development languages utilized for data scripting, algorithmic problem-solving, and responsive web user interfaces.",
    "cat-g2-badge": "Group 02",
    "cat-g2-title": "Data &amp; Tech",

    "cat-g2-desc": "SQL, database design, lakehouse architecture and data governance.",
    "cat-g3-badge": "Group 03",
    "cat-g3-title": "Cybersecurity &amp; Tools",
    "cat-g3-desc": "Practical security diagnostics, network sniffing, protocol dissection, and penetration testing simulation tools.",
    "cat-g4-badge": "Group 04",
    "cat-g4-title": "Soft Skills",
    "cat-g4-desc": "Interpersonal strengths and disciplined execution habits essential for agile engineering environments and collaborative projects.",

    "exp-num": "04",
    "exp-label": "Experience",
    "exp-title": "Learning by solving <em>real problems.</em>",
    "exp-depi-date": "Jul 2026 <span>—</span> Present",
    "exp-depi-kicker": "DEPI Trainee · Data Science",
    "exp-depi-title": "Microsoft Data Engineer Track",
    "exp-depi-c": "Combine traffic, weather and bus readings for six corridors.",
    "exp-depi-a": "Designed Azure SQL tables and built T-SQL views for the team.",
    "exp-depi-r": "The dashboard shows congestion, latest bus positions and two-hour speed trends.",
    "exp-nti-date": "Sep 2025",
    "exp-nti-kicker": "NTI Trainee &amp; Freelancer",
    "exp-nti-title": "Cybersecurity",
    "exp-nti-c": "Exploring practical network security concepts and common attack surfaces.",
    "exp-nti-a": "Applied reconnaissance, traffic analysis, and security assessment techniques in lab environments.",
    "exp-nti-r": "Completed 60 technical hours and 12 hours of freelance training.",
    "car-lbl-c": "<i>C</i> Challenge",
    "car-lbl-a": "<i>A</i> Action",
    "car-lbl-r": "<i>R</i> Result",
    "serv-num": "05",
    "serv-label": "Services",
    "serv-title": "Useful technical work, <em>without the noise.</em>",
    "serv-prob-lbl": "Problem:",
    "serv-res-lbl": "Result:",
    "serv-1-title": "Interactive Web UI/UX",
    "serv-1-prob": "Static interfaces struggle to engage visitors and convey premium value.",
    "serv-1-res": "Transforming ideas and concepts into responsive, high-performance digital experiences.",
    "serv-2-title": "Luxury Personal Portfolios",
    "serv-2-prob": "Generic templates fail to reflect your professional identity and credibility.",
    "serv-2-res": "Bespoke, high-end portfolio websites designed to highlight your expertise and convert clients.",
    "serv-3-title": "Motion &amp; GSAP Experiences",
    "serv-3-prob": "Heavy or unoptimized animations cause stutter and compromise page speed.",
    "serv-3-res": "Infusing dynamic character into web interfaces through lightweight, fluid animations.",
    "tab-portfolio-title": "Bespoke Portfolio ($10)",
    "tab-data-title": "Data Cleaning &amp; Analysis ($10)",
    "serv-badge": "SOLUTIONS &amp; EXPERTISE",
    "serv-kinetic-sub": "Choose a service, compare packages and request a quote.",

    "proj-num": "05",
    "proj-label": "Selected work",
    "proj-title": "Projects with a <em>purpose.</em>",
    "proj-intro": "Explore the workflow, my role and the results of each project.",
    "proj-fatma-kicker": "Portfolio website · Economics",
    "proj-fatma-title": "Fatma El-Zahraa | Personal portfolio",
    "proj-fatma-desc": "A portfolio for an economics graduate, bringing together bank internships, research and certificates.",
    "proj-fatma-role": "Front-end development",
    "proj-fatma-tools": "HTML · CSS · JavaScript · GSAP",
    "proj-fatma-c": "Make a long academic CV easy to scan on mobile.",
    "proj-fatma-a": "I grouped the internships into a timeline and added certificate previews.",
    "proj-fatma-r": "Visitors can review experience, open certificates and download the CV from one page.",
    "proj-hamdy-kicker": "Portfolio website · Banking",
    "proj-hamdy-title": "Mohamed Hamdy | Professional portfolio",
    "proj-hamdy-desc": "A personal website covering direct sales, bank operations and professional training.",
    "proj-hamdy-role": "Front-end development",
    "proj-hamdy-tools": "HTML · CSS · JavaScript",
    "proj-hamdy-c": "Separate job experience from qualifications without splitting the CV across pages.",
    "proj-hamdy-a": "I built responsive sections with quick navigation and a chronological work history.",
    "proj-hamdy-r": "Visitors can jump to a role, review credentials or open the résumé.",
    "proj-lbl-role": "Role:",
    "proj-lbl-c": "Challenge",
    "proj-lbl-a": "Action",
    "proj-lbl-tools": "Tools",
    "proj-lbl-techstack": "Tech Stack",
    "proj-lbl-r": "Result",
    "proj-ask": "Ask about this project",
    "proj-1-kicker": "Data &amp; Databases <span>•</span> MS SQL Server",
    "proj-1-title": "SQL Database Project",
    "proj-1-role": "Solo Database Designer / Developer.",
    "proj-1-c": "Organize connected information in a scalable, logical way.",
    "proj-1-a": "Designed a relational database with structured entities, relationships, and SQL queries.",
    "proj-1-tools": "MS SQL Server · SQL · RDBMS concepts.",
    "proj-1-r": "A solid database foundation that supports accurate storage and retrieval.",
    "proj-2-kicker": "Cybersecurity Lab <span>•</span> Network Analysis",
    "proj-2-title": "MITM Lab — Man-in-the-Middle Attack",
    "proj-2-role": "Solo Security Researcher (Executed the full attack simulation independently).",
    "proj-2-c": "Understand how intercepted network traffic can expose risk.",
    "proj-2-a": "Simulated ARP spoofing and observed traffic interception in a controlled lab.",
    "proj-2-tools": "Kali Linux · mitmproxy · Wireshark · ARP spoofing.",
    "proj-live-btn": "Live Demo",
    "nabd-title": "Nabd Masr",
    "nabd-kicker": "Data Engineering <span>•</span> DEPI Graduation Project",
    "nabd-desc": "Our team built a traffic dashboard for six major roads in Cairo and Alexandria. The demo uses simulated data for 18 buses.",
    "nabd-role": "Azure SQL database design and analytical views.",
    "nabd-tools": "Azure SQL Database · T-SQL · Azure Stream Analytics · Streamlit",
    "nabd-c": "Traffic sensors, buses and weather feeds report at different times.",
    "nabd-a": "I designed the SQL tables and wrote views to select the latest reading for each road and bus.",
    "nabd-r": "The dashboard shows current congestion alongside two-hour speed trends.",
    "banking-title": "Banking Analytics & Customer Segmentation",
    "satellite-title": "Satellite Power Forecasting",
    "surgescope-title": "SurgeScope",
    "surgescope-kicker": "Machine Learning · Regression",
    "surgescope-desc": "SurgeScope estimates the Lyft fare multiplier for a Boston trip using its route, service, pickup time and weather.",
    "surgescope-action": "I reviewed 307,408 Lyft quotes and checked data quality. Our team compared models on time-ordered splits and built a bilingual desktop app.",
    "surgescope-result": "Gradient boosting scored 0.1362 RMSE on 62,072 later quotes. Surge trips were harder to predict, with 0.4975 RMSE.",
    "surgescope-walkthrough": "View app screenshots",
    "satellite-kicker": "Data Analysis · Space Weather",
    "satellite-desc": "How much power will a satellite’s solar panels generate ten minutes from now? We tested this using telemetry from May 2024.",
    "satellite-action": "We aligned readings by availability time and tested forecasts on a later week. The best model used satellite telemetry alone.",
    "satellite-result": "Across 10,066 test forecasts, mean absolute error was 0.174 W, down 84.5% from using the latest reading.",
    "satellite-walkthrough": "View project images",
    "banking-kicker": "Data Analytics · Team Project",
    "banking-desc": "Our SSIS pipeline combines Excel and CSV files in SQL Server so analysts can explore six years of banking activity in Power BI.",
    "banking-action": "I built the SQL Server tables and checks that reconcile each SSIS load before Power BI reads the results.",
    "banking-result": "All 1,056,320 transactions loaded with zero rejects. A 10% increase in cash deposits would add CZK 241.85 million.",
    "banking-walkthrough": "View dashboards",
    "srms-kicker": "Database Security · Team Project",
    "srms-title": "Secure Student Records Management System",
    "srms-desc": "Our team built a bilingual desktop app for grades, attendance, and role upgrade requests.",
    "srms-action": "SQL checks roles, course assignments, and clearance before reading or changing records. Grades are encrypted at rest with AES-256.",
    "srms-result": "The demo covers five roles and four clearance levels. All 68 database checks passed with synthetic data.",
    "srms-walkthrough": "Project walkthrough",
    "nabd-play-pill": "Video Demo",
    "nabd-play-badge": "Watch the dashboard demo",
    "nabd-docs": "Project documentation",
    "proj-3-kicker": "Web Development <span>•</span> E-Commerce Frontend",
    "proj-3-title": "Book Fair &amp; Literature",
    "proj-3-desc": "A fully responsive, interactive e-commerce frontend web application built to simulate a seamless book-buying experience. Features dynamic UI, functional shopping cart logic, and a fast-paced checkout simulation.",
    "proj-3-role": "Front-End Web Developer (UI Architecture, Cart Logic &amp; Checkout Flow).",
    "proj-3-c": "Simulate a frictionless book purchasing workflow with stateful interactions and responsive layout.",
    "proj-3-a": "Engineered interactive book catalog browsing, functional shopping cart state, and instant checkout flow.",
    "proj-3-tools": "HTML5 · CSS3 · Vanilla JavaScript (ES6+).",
    "proj-3-r": "A clean, high-performance web application showcasing vanilla JS DOM manipulation and responsive styling.",
    "proj-3-play-pill": "▶ Video Demo",
    "proj-3-play-badge": "Watch Video Demo (market.mp4)",
    "proj-doc-btn": "View Documentation",
    "proj-4-kicker": "Cybersecurity <span>•</span> Kali Linux <span>•</span> Network Analysis",
    "proj-4-title": "NTI MITM Lab — ARP Spoofing",
    "proj-4-desc": "A cybersecurity Proof of Concept (PoC) simulating a Man-in-the-Middle attack using ARP spoofing, Kali Linux, Wireshark, and mitmproxy.",
    "proj-4-role": "Security Researcher &amp; Lab Practitioner.",
    "proj-4-tools": "Kali Linux · ARP Spoofing · Wireshark · mitmproxy.",
    "proj-4-c": "Analyze vulnerabilities in local network ARP tables and demonstrate unencrypted traffic interception.",
    "proj-4-a": "Conducted bidirectional ARP cache poisoning, routed traffic through mitmproxy, and dissected packets in Wireshark.",
    "proj-4-r": "Validated effective network defense strategies, ARP inspection (DAI), and HTTPS encryption countermeasures.",
    "proj-4-play-pill": "▶ Video Demo",
    "proj-4-play-badge": "Watch Video Demo (man in the middle video.mp4)",
    "modal-video-asset-lbl": "Video Asset:",
    "ach-num": "07",
    "ach-label": "Achievements",
    "ach-title": "Milestones that keep me <em>moving forward.</em>",
    "ach-1-kicker": "Data Engineering",
    "ach-1-title": "DEPI Selection",
    "ach-1-desc": "Selected for the Microsoft Data Engineer track, advancing focused learning in data science and engineering.",
    "ach-2-kicker": "Cybersecurity <span>•</span> Physical",
    "ach-2-title": "NTI Cybersecurity Academy <span class=\"tag-subtle\">(Physical Certificate)</span>",
    "ach-2-desc": "Completed a certification program with <strong>60 technical hours</strong> of cybersecurity training. Issued in-person as an official physical certificate.",
    "ach-3-kicker": "Technical Practice",
    "ach-3-title": "Hands-on Projects",
    "ach-3-desc": "Continuously applying computer science theory and security fundamentals through applied technical projects.",

    "proj-repo-btn": "GitHub Repo",

    "contact-num": "09",
    "contact-label": "Contact",
    "contact-title": "Let’s make your data <em>work harder.</em>",
    "contact-sub": "Have a project, internship, or collaboration in mind? I’d be glad to hear from you.",
    "contact-wa": "WhatsApp chat ↗",
    "contact-li": "LinkedIn profile ↗",
    "freelance-title": "Available for Freelance &amp; Contract Work",
    "freelance-upwork-sub": "Global Freelance &amp; Enterprise Contracts",
    "freelance-mostaql-sub": "Freelancer profile",
    "freelance-khamsat-sub": "Specialized Technical Services",
    "form-name-lbl": "Name",
    "form-name-ph": "Your name",
    "form-email-lbl": "Email",
    "form-email-ph": "you@email.com",
    "form-subject-lbl": "Subject",
    "form-subject-ph": "How can I help?",
    "form-message-lbl": "Message",
    "form-message-ph": "Tell me a little about your project...",
    "form-submit-btn": "Send message",
    "form-sending": "Sending…",
    "form-sent": "Message sent. Thanks for getting in touch!",
    "form-failed": "We couldn't confirm delivery.",
    "form-retry": "Your message is still here. Try again or open a draft below and press Send.",
    "form-gmail": "Open Gmail ↗",
    "form-mail": "Open email app ↗",
    "form-blank": "Please enter more than spaces.",
    "footer-direct-label": "Direct Contact",
    "footer-wa": "WhatsApp ↗",
    "footer-freelance-label": "Freelance:",
    "footer-whoami-label": "Who Am I",
    "footer-whoami-bio": "Omar Ebied. Data pipelines, analytics and automation in Cairo, Egypt.",
    "footer-copyright": "Omar Ebied. All rights reserved.",
    "footer-back-to-top": "Back to top ↑",
    "modal-cv-kicker": "Curriculum Vitae <span>•</span> Omar Ebied",
    "modal-cv-title": "Choose a CV to download",
    "modal-cv-fmt-lbl": "Format:",
    "modal-cv-fmt-val": "PDF &amp; DOCX • Verified Version",
    "modal-cv-dl-btn": "Open in Drive / Download",
    "modal-hr-kicker": "HackerRank <span>•</span> Verified Credential",
    "modal-kaggle-kicker": "Kaggle <span>•</span> Verified Credential",
    "modal-nti-kicker": "National Telecommunication Institute <span>•</span> Physical Certificate",
    "modal-cred-id-lbl": "Credential ID:",
    "modal-learner-lbl": "Learner:",
    "modal-verify-btn": "Verify Certificate",
    "modal-sql-basic-title": "SQL (Basic) Certificate",
    "modal-sql-adv-title": "SQL (Advanced) Certificate",
    "modal-py-title": "Python Certificate",
    "modal-pandas-title": "Pandas Certificate",
    "modal-nti-title": "NTI Cybersecurity Certification",
    "modal-nti-tag": "◈ Physical Paper Certificate (Issued In-Person)",
    "modal-nti-note": "60 technical hours of practical training in network defense, reconnaissance, traffic packet analysis, and security fundamentals at NTI Cybersecurity Academy.",
    "showcase-badge-text": "Interactive 3D Showcase",
    "showcase-headline": "Full-Stack Digital Ecosystem",
    "showcase-subtext": "Hover or tap the interactive hotspots to inspect key architecture, credentials, and performance layers.",
    "spot-1-badge": "UI Architecture",
    "spot-1-title": "Executive Hero &amp; Positioning",
    "spot-1-desc": "High-impact typography and bilingual architecture built to capture enterprise client trust immediately.",
    "spot-2-badge": "Verified Trust",
    "spot-2-title": "Accredited Credentials Gallery",
    "spot-2-desc": "Interactive certificate modal with live verification credentials from Cisco, NTI, and Mahara-Tech.",
    "spot-3-badge": "Conversion Funnel",
    "spot-3-title": "Omni-Channel Inquiries",
    "spot-3-desc": "Direct client inquiry pathways with instant validation, accessible touch targets, and zero friction.",
    "showcase-tab-1": "Overview Hero",
    "showcase-tab-2": "Education",
    "showcase-tab-3": "Skills Matrix",
    "showcase-tab-4": "Certificates",
    "showcase-tab-5": "Contact Hub"
},
    ar: {
    "nav-home": "الرئيسية",
    "nav-about": "نبذة عني",
    "nav-skills": "المهارات",
    "nav-education": "التعليم",
    "nav-projects": "المشاريع",
    "nav-services": "الخدمات",
    "nav-certificates": "الشهادات",
    "nav-contact": "تواصل معي",
    "toggle-lang": "اللغة: <strong class=\"lang-text\">EN</strong>",
    "toggle-theme": "المظهر: <strong class=\"theme-text\">داكن</strong>",
    "hero-status": "متاح للتدريب ومشاريع العمل الحر",
    "hero-greeting": "مرحباً، أنا",
    "hero-name-first": "عمر",
    "hero-name-last": "عبيد.",
    "hero-role": "مهندس بيانات | تحليلات وأتمتة",
    "hero-usp": "أبني مسارات للبيانات وأؤتمت التقارير وأحوّل ملفات Excel إلى لوحات Power BI تساعد الفرق على اتخاذ قراراتها.",
    "hero-cta-work": "استعرض أعمالي",
    "hero-cta-cv": "تحميل السيرة الذاتية",
    "bi-featured": "لوحات Power BI (من ٢٥ دولار)",
    "bi-title": "لوحات بيانات تفاعلية للأعمال",
    "bi-desc": "حوّل ملفات إكسل للوحة مبيعات تفاعلية. جرّب مثال الكافيه وقارن الفروع وشوف تأثير تقليل الهالك على الربح.",
    "bi-order-label": "راجع طلبك",
    "hero-cta-contact": "تواصل معي",
    "hero-location": "<i>⌖</i> القاهرة، مصر",
    "hero-grad": "<i>◈</i> جامعة حلوان الأهلية • دفعة ٢٠٢٨",
    "chip-data": "بيانات",
    "chip-sec": "SQL",
    "hero-scroll": "<span>مرر</span><span>إلى</span><span>الأسفل</span>",
    "about-num": "٠١",
    "about-label": "نبذة عني",
    "about-greeting": "مرحباً، أنا عمر عبيد",
    "about-hook": "أراجع البيانات <em>وراء كل رسم.</em>",
    "about-title": "بناء الجسر بين <em>البيانات الخام</em>، والرؤى الاستراتيجية، والأنظمة الآمنة.",
    "about-p1": "أنا عمر، طالب علوم حاسب وتكنولوجيا معلومات بجامعة حلوان الأهلية، دفعة ٢٠٢٨. أتخصص في هندسة البيانات ضمن مسار Microsoft Data Engineer بمبادرة رواد مصر الرقمية.",
    "about-p2": "صممت جداول واستعلامات Azure SQL للوحة المرور في نبض مصر. وفي مشروع البنوك كتبت فحوصات لمطابقة أكثر من مليون معاملة مع مستودع البيانات. ومن تدريبي في الأمن السيبراني في NTI تعلمت أهمية تحديد صلاحيات الوصول.",
    "about-link": "مسيرتي التعليمية وشهاداتي",
    "qi-badge": "معلومات سريعة",
    "qi-name-lbl": "الاسم",
    "qi-name-val": "عمر عبيد",
    "qi-track-lbl": "المسار",
    "qi-track-val": "هندسة البيانات والتحليلات",
    "qi-email-lbl": "البريد الإلكتروني",
    "qi-location-lbl": "الموقع",
    "qi-location-val": "القاهرة، مصر",
    "qi-education-lbl": "التعليم",
    "qi-education-val": "جامعة حلوان الأهلية (CSIT)",
    "qi-contact-btn": "تواصل معي لبدء مشروعك",

    "edu-num": "٠٢",
    "edu-label": "التعليم والشهادات",
    "edu-kicker": "٢٠٢٤ — ٢٠٢٨ <span>•</span> القاهرة، مصر",
    "edu-degree": "بكالوريوس علوم الحاسب وتكنولوجيا المعلومات <span>(CSIT)</span>",
    "edu-school": 'جامعة حلوان الأهلية <span class="abbr">HNU</span>',
    "edu-cw-title": "المقررات الأكاديمية المختارة",
    "edu-cw-db": "أنظمة قواعد البيانات",
    "edu-cw-algo": "الخوارزميات",
    "edu-cw-prog": "البرمجة",
    "edu-cw-net": "شبكات الحاسب",
    "edu-cw-os": "أنظمة التشغيل",
    "cert-sec-kicker": "مؤهلات واعتمادات مهنية موثقة",
    "cert-sec-title": "الشهادات والاعتمادات المهنية",
    "cert-view-img": "اضغط لعرض الشهادة",
    "cert-view-btn": "عرض الشهادة",
    "cert-verify-btn": "التحقق أونلاين",
    "cert-cred-id-lbl": "معرّف الشهادة:",
    "cert-learner-lbl": "المعرّف:",
    "cert-sql-basic-kicker": "هاكر رانك <span>•</span> أكتوبر ٢٠٢٦",
    "cert-sql-basic-title": "SQL (مستوى أساسي)",
    "cert-sql-basic-desc": "تغطي العمليات الجوهرية لقواعد البيانات العلائقية: بناء الاستعلامات، الربط (Joins)، التصفية، الدوال التجميعية واسترجاع البيانات بكفاءة.",
    "cert-sql-adv-kicker": "هاكر رانك <span>•</span> أكتوبر ٢٠٢٦",
    "cert-sql-adv-title": "SQL (مستوى متقدم)",
    "cert-sql-adv-desc": "تغطي الاستعلامات المتقدمة، دوال النوافذ (Window Functions)، التعبيرات الجدولية العامة التكرارية (CTEs)، تحسين الاستعلامات والنمذجة المعقدة.",
    "cert-kaggle-kicker": "كاجل <span>•</span> اعتماد رسمي موثق",
    "cert-py-title": "بايثون (Python)",
    "cert-py-desc": "تثبت الكفاءة في أساسيات لغة بايثون: البنية البرمجية، المتغيرات، الدوال، الشروط المنطقية، القوائم، الحلقات التكرارية والمكتبات الخارجية.",
    "cert-pandas-title": "بانداس (Pandas)",
    "cert-pandas-desc": "معالجة وتحليل البيانات عملياً باستخدام Pandas: فهرسة وتجميع وفرز البيانات، الدوال الإحصائية، والتعامل مع القيم المفقودة.",
    "cert-nti-kicker": "المعهد القومي للاتصالات <span>•</span> سبتمبر ٢٠٢٥",
    "cert-nti-title": "شهادة الأمن السيبراني من NTI",
    "cert-nti-desc": "٦٠ ساعة تدريب تقنية في الدفاع عن الشبكات، جمع المعلومات، تحليل حزم المرور، وأساسيات الأمن السيبراني.",
    "cert-nti-physical-tag": "◈ شهادة ورقية معتمدة",
    "cert-nti-view-btn": "عرض الشهادة الورقية",
    "cert-nti-no-link": "(شهادة ورقية رسمية)",
    "skills-num": "٠٣",
    "skills-label": "المهارات",
    "skills-title": "مجموعة مهارات عملية <em>ومتطورة باستمرار.</em>",
    "skills-sub": "اختار أداة عشان تشوف المشروع أو التدريب المرتبط بيها.",

    "cat-g1-badge": "المجموعة الأولى",
    "cat-g1-title": "لغات البرمجة",
    "cat-g1-desc": "لغات برمجية أساسية ونظامية ولتطوير الويب تُستخدم في معالجة البيانات، حل المشكلات الخوارزمية، وبناء واجهات مستخدم متجاوبة.",
    "cat-g2-badge": "المجموعة الثانية",
    "cat-g2-title": "تكنولوجيا البيانات",

    "cat-g2-desc": "لغة SQL وتصميم قواعد البيانات وبنية Lakehouse وحوكمة البيانات.",
    "cat-g3-badge": "المجموعة الثالثة",
    "cat-g3-title": "الأمن السيبراني والأدوات",
    "cat-g3-desc": "فحص وتشخيص أمان الشبكات، تحليل الحزم والبروتوكولات، وأدوات محاكاة اختبار الاختراق.",
    "cat-g4-badge": "المجموعة الرابعة",
    "cat-g4-title": "المهارات الشخصية",
    "cat-g4-desc": "قدرات تواصل وانضباط عملي أساسية لبيئات العمل الهندسية التعاونية وإدارة المشاريع التقنية.",

    "exp-num": "٠٤",
    "exp-label": "الخبرات العملية",
    "exp-title": "التعلم من خلال حل <em>مشكلات واقعية.</em>",
    "exp-depi-date": "يوليو ٢٠٢٦ <span>—</span> حتى الآن",
    "exp-depi-kicker": "متدرب مبادرة DEPI · علوم البيانات",
    "exp-depi-title": "مسار مهندس بيانات مايكروسوفت (Microsoft Data Engineer)",
    "exp-depi-c": "جمع قراءات المرور والطقس والحافلات لستة محاور.",
    "exp-depi-a": "صممت جداول Azure SQL واستعلامات T-SQL للفريق.",
    "exp-depi-r": "تعرض اللوحة الازدحام وآخر مواقع الحافلات وتغيّر السرعة خلال ساعتين.",
    "exp-nti-date": "سبتمبر ٢٠٢٥",
    "exp-nti-kicker": "متدرب بالمعهد القومي للاتصالات وعامل حر",
    "exp-nti-title": "الأمن السيبراني",
    "exp-nti-c": "استكشاف وتطبيق مفاهيم أمان الشبكات العملية وأبرز نقاط الهجوم والتهديدات الشائعة.",
    "exp-nti-a": "تطبيق تقنيات الاستطلاع، تحليل حزم المرور، وتقييم الثغرات الأمنية في بيئات مختبرية مخصصة.",
    "exp-nti-r": "أتممت ٦٠ ساعة تقنية و١٢ ساعة تدريب على العمل الحر.",
    "car-lbl-c": "<i>C</i> التحدي",
    "car-lbl-a": "<i>A</i> الإجراء",
    "car-lbl-r": "<i>R</i> النتيجة",
    "serv-num": "٠٥",
    "serv-label": "الخدمات التقنية",
    "serv-title": "أعمال تقنية ذات قيمة حقيقية، <em>بدون تعقيد.</em>",
    "serv-prob-lbl": "المشكلة:",
    "serv-res-lbl": "النتيجة:",
    "serv-1-title": "تطوير واجهات رقمية متكاملة",
    "serv-1-prob": "الواجهات التقليدية الثابتة تفتقر للجاذبية وتفشل في تحويل الزوار إلى عملاء.",
    "serv-1-res": "تحويل الأفكار والتصميمات إلى واجهات رقمية عصرية سريعة الاستجابة.",
    "serv-2-title": "بناء معارض الأعمال الاحترافية",
    "serv-2-prob": "القوالب الجاهزة المكررة تعجز عن إبراز مكانتك المهنية ومصداقيتك.",
    "serv-2-res": "تصميم وبرمجة مواقع شخصية فخمة تبرز هويتك المهنية وتجذب العملاء.",
    "serv-3-title": "تحريك الواجهات وتجربة المستخدم",
    "serv-3-prob": "الحركات الثقيلة وغير المدروسة تبطئ تصفح الموقع وتشتت انتباه الزوار.",
    "serv-3-res": "إضافة روح تفاعلية للمواقع باستخدام أحدث تقنيات الأنيميشن السلس دون التأثير على سرعة التصفح.",
    "tab-portfolio-title": "بناء بورتفوليو احترافي ($10)",
    "tab-data-title": "تنظيف وتحليل البيانات ($10)",
    "serv-badge": "الحلول والخبرات المهنية",
    "serv-kinetic-sub": "اختار الخدمة وقارن الباقات واطلب عرض سعر.",

    "proj-num": "٠٥",
    "proj-label": "المشاريع المختارة",
    "proj-title": "مشاريع برمجية ذات <em>هدف وتأثير.</em>",
    "proj-intro": "استكشف مراحل التنفيذ ودوري والنتائج في كل مشروع.",
    "proj-fatma-kicker": "موقع شخصي · اقتصاد",
    "proj-fatma-title": "فاطمة الزهراء | موقع شخصي",
    "proj-fatma-desc": "موقع لخريجة اقتصاد يجمع التدريبات البنكية والبحث العلمي والشهادات.",
    "proj-fatma-role": "تطوير الواجهة",
    "proj-fatma-tools": "HTML · CSS · JavaScript · GSAP",
    "proj-fatma-c": "عرض سيرة أكاديمية طويلة بشكل سهل على الموبايل.",
    "proj-fatma-a": "جمعت التدريبات في خط زمني وأضفت معاينة للشهادات.",
    "proj-fatma-r": "يمكن للزائر استعراض الخبرات والشهادات وتحميل السيرة من صفحة واحدة.",
    "proj-hamdy-kicker": "موقع شخصي · أعمال مصرفية",
    "proj-hamdy-title": "محمد حمدي | موقع مهني",
    "proj-hamdy-desc": "موقع شخصي لعرض خبرات المبيعات المباشرة والأعمال المصرفية والتدريب المهني.",
    "proj-hamdy-role": "تطوير الواجهة",
    "proj-hamdy-tools": "HTML · CSS · JavaScript",
    "proj-hamdy-c": "فصل الخبرة العملية عن المؤهلات مع إبقاء السيرة في صفحة واحدة.",
    "proj-hamdy-a": "صممت أقسامًا متجاوبة مع تنقل سريع وخط زمني للخبرة.",
    "proj-hamdy-r": "يقدر الزائر ينتقل لوظيفة محددة ويراجع المؤهلات ويفتح السيرة الذاتية.",
    "proj-lbl-role": "الدور:",
    "proj-lbl-c": "التحدي",
    "proj-lbl-a": "الإجراء",
    "proj-lbl-tools": "التقنيات",
    "proj-lbl-techstack": "حزمة التقنيات",
    "proj-lbl-r": "النتيجة",
    "proj-ask": "استفسر عن هذا المشروع",
    "proj-1-kicker": "البيانات وقواعد البيانات <span>•</span> MS SQL Server",
    "proj-1-title": "مشروع تصميم وتطوير قاعدة بيانات SQL",
    "proj-1-role": "مصمم ومطور قواعد بيانات مستقل (المسؤول بالكامل عن التصميم والتنفيذ).",
    "proj-1-c": "تنظيم وهيكلة البيانات المترابطة بطريقة منطقية قابلة للتوسع وبأعلى كفاءة استرجاع.",
    "proj-1-a": "تصميم قاعدة بيانات علائقية كاملة، تحديد الجداول والارتباطات، وكتابة استعلامات SQL معقدة.",
    "proj-1-tools": "MS SQL Server · استعلامات SQL · مفاهيم RDBMS.",
    "proj-1-r": "بنية تحتية متينة لقاعدة البيانات تضمن حفظ البيانات بدقة وسرعة استعلام عالية.",
    "proj-2-kicker": "مختبر الأمن السيبراني <span>•</span> تحليل الشبكات",
    "proj-2-title": "مختبر محاكاة هجوم الوسيط (Man-in-the-Middle)",
    "proj-2-role": "باحث أمني مستقل (تنفيذ محاكاة الهجوم بالكامل بشكل فردي في بيئة معزولة).",
    "proj-2-c": "فهم كيفية اعتراض البيانات عبر الشبكة وكشف المخاطر التي تهدد سرية المعلومات.",
    "proj-2-a": "محاكاة هجوم تزييف ARP واعتراض وفحص حزم البيانات داخل بيئة مختبرية محكمة.",
    "proj-2-tools": "نظام Kali Linux · أداة mitmproxy · برنامج Wireshark · تقنية ARP Spoofing.",
    "proj-2-r": "فهم عملي تطبيقي لسلوكيات الهجمات الشبكية وسبل تعزيز آليات الحماية والتشفير.",
    "proj-live-btn": "تصفح المشروع حيّاً",
    "nabd-title": "نبض مصر",
    "nabd-kicker": "هندسة البيانات <span>•</span> مشروع تخرج مبادرة رواد مصر الرقمية",
    "nabd-desc": "طوّرنا لوحة لمتابعة حركة المرور على ستة محاور في القاهرة والإسكندرية. يعرض الفيديو محاكاة لحركة ١٨ أتوبيسًا.",
    "nabd-role": "تصميم قاعدة بيانات Azure SQL وإنشاء عروض تحليلية.",
    "nabd-tools": "Azure SQL Database · T-SQL · Azure Stream Analytics · Streamlit",
    "nabd-c": "تصل قراءات المرور ومواقع الأتوبيسات وبيانات الطقس في أوقات مختلفة.",
    "nabd-a": "صممت الجداول وكتبت استعلامات لاختيار أحدث قراءة لكل محور وأحدث موقع لكل أتوبيس.",
    "nabd-r": "تعرض اللوحة مستوى الازدحام الحالي وتغيّر السرعة خلال آخر ساعتين.",
    "banking-title": "تحليل المعاملات البنكية وشرائح العملاء",
    "satellite-title": "التنبؤ بقدرة الألواح الشمسية للأقمار الصناعية",
    "surgescope-title": "SurgeScope",
    "surgescope-kicker": "تعلّم الآلة · الانحدار",
    "surgescope-desc": "يقدّر التطبيق معامل زيادة أجرة رحلات Lyft في بوسطن حسب المسار والخدمة ووقت الانطلاق والطقس.",
    "surgescope-action": "راجعت جودة بيانات ٣٠٧٬٤٠٨ تسعيرات من Lyft. قارن فريقنا النماذج بترتيب زمني وطوّر تطبيقًا مكتبيًا بالعربية والإنجليزية.",
    "surgescope-result": "سجّل نموذج التعزيز التدريجي خطأ RMSE قدره ٠٫١٣٦٢ على ٦٢٬٠٧٢ تسعيرة لاحقة، وارتفع إلى ٠٫٤٩٧٥ عند زيادة الأجرة.",
    "surgescope-walkthrough": "عرض صور التطبيق",
    "satellite-kicker": "تحليل البيانات · طقس الفضاء",
    "satellite-desc": "كم واط ستولّد ألواح القمر الصناعي بعد عشر دقائق؟ اختبرنا التنبؤ باستخدام قراءات مايو ٢٠٢٤.",
    "satellite-action": "ربطنا القراءات حسب وقت إتاحتها واختبرنا التنبؤات على أسبوع لاحق. اعتمد أفضل نموذج على قراءات القمر الصناعي وحدها.",
    "satellite-result": "بلغ متوسط الخطأ المطلق ٠٫١٧٤ واط في ١٠٬٠٦٦ تنبؤًا، بانخفاض ٨٤٫٥٪ مقارنة باستخدام آخر قراءة.",
    "satellite-walkthrough": "عرض صور المشروع",
    "banking-kicker": "تحليل البيانات · مشروع جماعي",
    "banking-desc": "جمعنا بيانات Excel وCSV باستخدام SSIS في قاعدة SQL Server لتحليل ست سنوات من المعاملات البنكية في Power BI.",
    "banking-action": "صممت جداول SQL Server وفحوصات لمطابقة أعداد المعاملات بعد كل تحميل من SSIS وقبل عرضها في Power BI.",
    "banking-result": "حمّلنا ١٬٠٥٦٬٣٢٠ معاملة من غير رفض أي صف. زيادة الإيداعات النقدية بنسبة ١٠٪ تعني ٢٤١٫٨٥ مليون كرونة تشيكية إضافية.",
    "banking-walkthrough": "عرض لوحات البيانات",
    "srms-kicker": "أمن قواعد البيانات · مشروع جماعي",
    "srms-title": "نظام إدارة سجلات الطلاب الآمن",
    "srms-desc": "طوّرنا تطبيق سطح مكتب باللغتين لإدارة الدرجات والحضور وطلبات ترقية الأدوار.",
    "srms-action": "تتحقق قاعدة البيانات من الدور وتعيين المقرر ومستوى التصريح قبل قراءة السجلات أو تعديلها. وتُشفّر الدرجات عند التخزين باستخدام AES-256.",
    "srms-result": "يغطي العرض خمسة أدوار وأربعة مستويات تصريح. نجح ٦٨ فحصًا لقاعدة البيانات باستخدام بيانات تجريبية.",
    "srms-walkthrough": "شرح المشروع",
    "nabd-play-pill": "عرض بالفيديو",
    "nabd-play-badge": "شاهد لوحة المتابعة",
    "nabd-docs": "توثيق المشروع",
    "proj-3-kicker": "تطوير الويب <span>•</span> واجهات المتاجر الإلكترونية",
    "proj-3-title": "معرض الكتاب والأدب (Book Fair & Literature)",
    "proj-3-desc": "تطبيق ويب تفاعلي متجاوب بالكامل للمتاجر الإلكترونية، صُمم لمحاكاة تجربة شراء كتب سلسة وسريعة. يتميز بواجهة ديناميكية، ومنطق متكامل لحسابات عربة التسوق، ومحاكاة فورية للدفع وإنهاء الطلب.",
    "proj-3-role": "مطور واجهات أمامية (هندسة واجهة المستخدم، منطق عربة التسوق، وتدفق إتمام الطلب).",
    "proj-3-c": "محاكاة تجربة تسوق وشراء كتب سلسة وسريعة دون تعقيد، مع إدارة حالة العربة بشكل فوري.",
    "proj-3-a": "تطوير تصفح تفاعلي للكتب، وإدارة حالة عربة التسوق والإجمالي بالـ DOM، ومحاكاة عملية الدفع.",
    "proj-3-tools": "HTML5 · CSS3 · جافاسكريبت (Vanilla JS).",
    "proj-3-r": "واجهة متجر إلكتروني عالية الأداء وسريعة الاستجابة تعكس التمكن من جافاسكريبت وتصميم الويب.",
    "proj-3-play-pill": "▶ فيديو توضيحي",
    "proj-3-play-badge": "مشاهدة العرض المرئي (market.mp4)",
    "proj-doc-btn": "عرض التوثيق",
    "proj-4-kicker": "الأمن السيبراني <span>•</span> كالي لينكس <span>•</span> تحليل الشبكات",
    "proj-4-title": "مختبر NTI للهجمات الوسيطة — هجوم ARP Spoofing",
    "proj-4-desc": "إثبات مفهوم (PoC) للأمن السيبراني يحاكي هجوم الرجل في المنتصف (Man-in-the-Middle) باستخدام انتحال ARP ونظام Kali Linux وWireshark وmitmproxy.",
    "proj-4-role": "باحث أمني وممارس للمختبرات العملية.",
    "proj-4-tools": "كالي لينكس · انتحال ARP · وايرشارك · mitmproxy.",
    "proj-4-c": "تحليل الثغرات الأمنية في جداول ARP على الشبكة المحلية وملاحظة اعتراض حركة المرور غير المشفرة.",
    "proj-4-a": "تنفيذ تسميم ذاكرة التخزين المؤقت لـ ARP وتوجيه البيانات عبر mitmproxy وتحليل الحزم في Wireshark.",
    "proj-4-r": "التحقق من استراتيجيات الدفاع الفعالة عن الشبكة كفحص ARP الديناميكي (DAI) وتدابير التشفير HTTPS.",
    "proj-4-play-pill": "▶ فيديو توضيحي",
    "proj-4-play-badge": "مشاهدة العرض المرئي (man in the middle video.mp4)",
    "modal-video-asset-lbl": "ملف الفيديو:",
    "ach-num": "٠٧",
    "ach-label": "الإنجازات",
    "ach-title": "محطات مهمة تدفعني دائماً <em>نحو التطور والتقدم.</em>",
    "ach-1-kicker": "هندسة البيانات",
    "ach-1-title": "القبول في مبادرة DEPI",
    "ach-1-desc": "تم اختياري في مسار مهندس بيانات مايكروسوفت ضمن مبادرة رواد مصر الرقمية لتعميق التخصص في علم وهندسة البيانات.",
    "ach-2-kicker": "الأمن السيبراني <span>•</span> شهادة ورقية",
    "ach-2-title": "أكاديمية الأمن السيبراني NTI <span class=\"tag-subtle\">(شهادة معتمدة)</span>",
    "ach-2-desc": "إتمام البرنامج المعتمد بـ <strong>٦٠ ساعة تدريب تقنية</strong> في الأمن السيبراني وتسلم الشهادة الرسمية حضورياً.",
    "ach-3-kicker": "التطبيق العملي",
    "ach-3-title": "مشاريع تقنية تطبيقية",
    "ach-3-desc": "التطبيق المستمر للنظريات الأكاديمية وأسس الحماية عبر بناء مشاريع برمجية حقيقية.",

    "proj-repo-btn": "مستودع GitHub",

    "contact-num": "٠٩",
    "contact-label": "تواصل معي",
    "contact-title": "دعنا نجعل بياناتك <em>أكثر فاعلية وتأثيراً.</em>",
    "contact-sub": "هل لديك مشروع، فرصة تدريب، أو تعاون تقني ترغب في مناقشته؟ يسعدني دائماً تواصلك.",
    "contact-wa": "محادثة عبر واتساب ↖",
    "contact-li": "حساب لينكد إن ↖",
    "freelance-title": "متاح للعمل الحر والتعاقدات البرمجية",
    "freelance-upwork-sub": "تعاقدات ومشاريع دولية للبيانات والبرمجة",
    "freelance-mostaql-sub": "حساب موثق لتنفيذ المشاريع التقنية",
    "freelance-khamsat-sub": "خدمات رقمية واستشارية متخصصة",
    "form-name-lbl": "الاسم",
    "form-name-ph": "اسمك الكريم",
    "form-email-lbl": "البريد الإلكتروني",
    "form-email-ph": "بريدك الإلكتروني",
    "form-subject-lbl": "الموضوع",
    "form-subject-ph": "كيف يمكنني مساعدتك؟",
    "form-message-lbl": "الرسالة",
    "form-message-ph": "اكتب تفاصيل مشروعك أو استفسارك هنا...",
    "form-submit-btn": "إرسال الرسالة",
    "form-sending": "جاري الإرسال…",
    "form-sent": "تم إرسال رسالتك. شكرًا لتواصلك!",
    "form-failed": "تعذّر تأكيد الإرسال.",
    "form-retry": "رسالتك لسه موجودة. جرّب تاني أو افتح المسودة من هنا واضغط إرسال.",
    "form-gmail": "افتح Gmail ↗",
    "form-mail": "افتح تطبيق البريد ↗",
    "form-blank": "اكتب محتوى في الخانة دي بدل المسافات.",
    "footer-direct-label": "التواصل المباشر",
    "footer-wa": "واتساب ↖",
    "footer-freelance-label": "العمل الحر:",
    "footer-whoami-label": "من أنا",
    "footer-whoami-bio": "عمر عبيد. هندسة البيانات والتحليلات والأتمتة في القاهرة، مصر.",
    "footer-copyright": "عمر عبيد. جميع الحقوق محفوظة.",
    "footer-back-to-top": "العودة للأعلى ↑",
    "modal-cv-kicker": "السيرة الذاتية <span>•</span> عمر عبيد",
    "modal-cv-title": "اختار نسخة السيرة الذاتية",
    "modal-cv-fmt-lbl": "الصيغة:",
    "modal-cv-fmt-val": "PDF و DOCX • نسخة موثقة محدثة",
    "modal-cv-dl-btn": "فتح في Google Drive / تحميل",
    "modal-hr-kicker": "هاكر رانك <span>•</span> اعتماد رسمي موثق",
    "modal-kaggle-kicker": "كاجل <span>•</span> اعتماد رسمي موثق",
    "modal-nti-kicker": "المعهد القومي للاتصالات <span>•</span> شهادة ورقية معتمدة",
    "modal-cred-id-lbl": "معرّف الشهادة:",
    "modal-learner-lbl": "المتعلّم:",
    "modal-verify-btn": "التحقق من الشهادة",
    "modal-sql-basic-title": "شهادة SQL (المستوى الأساسي)",
    "modal-sql-adv-title": "شهادة SQL (المستوى المتقدم)",
    "modal-py-title": "شهادة بايثون (Python)",
    "modal-pandas-title": "شهادة بانداس (Pandas)",
    "modal-nti-title": "شهادة الأمن السيبراني من NTI",
    "modal-nti-tag": "◈ شهادة ورقية رسمية معتمدة (مسلمة حضورياً)",
    "modal-nti-note": "٦٠ ساعة تدريب تقنية في الدفاع عن الشبكات، جمع المعلومات، تحليل حزم المرور، وأساسيات الأمن السيبراني بأكاديمية NTI.",
    "showcase-badge-text": "عرض تفاعلي ثلاثي الأبعاد",
    "showcase-headline": "منظومة رقمية متكاملة",
    "showcase-subtext": "مرر المؤشر أو اضغط على النقاط التفاعلية لاستعراض البنية الهندسية، والاعتمادات الموثقة، وطبقات الأداء.",
    "spot-1-badge": "هندسة الواجهات",
    "spot-1-title": "واجهة تنفيذية وهوية احترافية",
    "spot-1-desc": "تصميم بصري متقن وبنية ثنائية اللغة مصممة لبناء الثقة الفورية لدى عملاء الشركات والمؤسسات.",
    "spot-2-badge": "اعتمادات موثقة",
    "spot-2-title": "معرض الشهادات والاعتمادات المهنية",
    "spot-2-desc": "نافذة عرض تفاعلية للشهادات مع روابط تحقق رسمية ومباشرة للجهات المانحة.",
    "spot-3-badge": "قنوات التواصل",
    "spot-3-title": "تواصل معي لبدء مشروعك",
    "spot-3-desc": "مسارات تواصل مباشرة وسريعة الاستجابة تضمن تجربة سلسة لبدء المشاريع والتعاقدات.",
    "showcase-tab-1": "الواجهة الرئيسية",
    "showcase-tab-2": "المسار الأكاديمي",
    "showcase-tab-3": "مصفوفة المهارات",
    "showcase-tab-4": "الشهادات المعتمدة",
    "showcase-tab-5": "مركز التواصل"
}
  };

  let lenis = null;
  let isCurvedMenuOpen = false;
  let syncProjectCounterLanguage = null;

  const syncLenisScrollState = () => {
    if (!lenis) return;
    const anyModalOpen = !!document.querySelector('.cert-modal.is-open, .modal.is-open');
    const mobileOpen = !!(mobileMenu && mobileMenu.classList.contains('is-open'));
    if (anyModalOpen || mobileOpen || isCurvedMenuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  };

  const setLanguage = (lang) => {
    const isArabic = lang === 'ar';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    body.classList.toggle('rtl-mode', isArabic);

    // 1. Text elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang] && i18n[lang][key] !== undefined) {
        el.innerHTML = i18n[lang][key];
      }
    });

    // 2. Input/Textarea placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (i18n[lang] && i18n[lang][key] !== undefined) {
        el.setAttribute('placeholder', i18n[lang][key]);
      }
    });

    // 3. Update Toggle Buttons
    langToggles.forEach((btn) => {
      const text = btn.querySelector('.lang-text');
      if (text) text.textContent = isArabic ? 'EN' : 'AR';
      btn.setAttribute('aria-label', isArabic ? 'Switch language to English' : 'Switch language to Arabic');
      btn.setAttribute('title', isArabic ? 'تبديل إلى الإنجليزية' : 'Switch to Arabic');
    });

    const isLight = body.classList.contains('light-mode');
    themeToggles.forEach((t) => {
      const text = t.querySelector('.theme-text');
      if (text) text.textContent = isLight ? (isArabic ? 'فاتح' : 'Light') : (isArabic ? 'داكن' : 'Dark');
    });

    if (typeof syncProjectCounterLanguage === 'function') {
      syncProjectCounterLanguage();
    }

    document.dispatchEvent(new Event('portfolio:language'));


    if (typeof window.ScrollTrigger !== 'undefined') {
      setTimeout(() => window.ScrollTrigger.refresh(), 60);
    }
  };

  const savedLang = localStorage.getItem('omar-lang') || 'en';
  setLanguage(savedLang === 'ar' ? 'ar' : 'en');

  langToggles.forEach((btn) => {
    btn.addEventListener('click', function () {
      if (this && typeof this.blur === 'function') this.blur();
      const newLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('omar-lang', newLang);
      setLanguage(newLang);
    });
  });

  profileImage.addEventListener('error', () => profileFrame.classList.add('no-image'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: '0px 0px 50px 0px' });
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

  const navLinks = [...nav.querySelectorAll('a')];
  const mobileNavLinks = [...document.querySelectorAll('.mobile-nav-link')];

  function setActiveNav(id) {
    if (!id) return;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
    mobileNavLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  }

  // Smooth click tracking to avoid flickering during smooth scroll
  let isNavClicking = false;
  let navClickTimeout = null;
  [...navLinks, ...mobileNavLinks].forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const id = href.slice(1);
        setActiveNav(id);
        isNavClicking = true;
        clearTimeout(navClickTimeout);
        navClickTimeout = setTimeout(() => {
          isNavClicking = false;
        }, 800);
      }
    });
  });

  // Accurate Scroll Spy with distinct bounding calculation for nested #certificates
  const navTargetIds = ['home', 'about', 'skills', 'education', 'projects', 'certificates', 'services', 'contact'];

  function updateScrollSpy() {
    if (isNavClicking) return;
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Bottom reached -> Contact is active
    if (scrollY + viewportHeight >= docHeight - 80) {
      setActiveNav('contact');
      return;
    }

    // Top reached -> Home is active
    if (scrollY < 120) {
      setActiveNav('home');
      return;
    }

    const triggerPoint = scrollY + 160;

    // Collect elements with their document top coordinates
    const targets = navTargetIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const top = rect.top + scrollY;
      return { id, top };
    }).filter(Boolean).sort((a, b) => a.top - b.top);

    let activeId = targets[0]?.id || 'home';
    for (let i = 0; i < targets.length; i++) {
      if (triggerPoint >= targets[i].top) {
        activeId = targets[i].id;
      } else {
        break;
      }
    }
    setActiveNav(activeId);
  }

  let scrollSpyRaf = null;
  window.addEventListener('scroll', () => {
    if (!scrollSpyRaf) {
      scrollSpyRaf = requestAnimationFrame(() => {
        updateScrollSpy();
        scrollSpyRaf = null;
      });
    }
  }, { passive: true });

  updateScrollSpy();
  window.addEventListener('resize', updateScrollSpy, { passive: true });

  document.getElementById('current-year').textContent = new Date().getFullYear();

  // Certificate & CV Modals / Popups
  let lastFocusedElement = null;

  const openCertModal = (modalId, trigger = null) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    const hoverPreviewEl = document.getElementById('project-hover-preview');
    if (hoverPreviewEl) hoverPreviewEl.classList.remove('is-visible');

    // Dynamically configure video modal when triggered from a video mockup element
    if (trigger && (modalId === 'project-video-modal' || modal.classList.contains('project-video-modal'))) {
      const videoSrc = trigger.getAttribute('data-video');
      const posterSrc = trigger.getAttribute('data-poster');
      const title = trigger.getAttribute('data-title');
      const titleI18n = trigger.getAttribute('data-title-i18n');
      const kicker = trigger.getAttribute('data-kicker');
      const kickerI18n = trigger.getAttribute('data-kicker-i18n');
      const asset = trigger.getAttribute('data-asset');
      const demoUrl = trigger.getAttribute('data-demo-url');
      const demoLabel = trigger.getAttribute('data-demo-label') || 'Live Demo';
      const demoI18n = trigger.getAttribute('data-demo-i18n');
      const repoUrl = trigger.getAttribute('data-repo-url');

      const video = modal.querySelector('video');
      if (video && videoSrc) {
        const source = video.querySelector('source');
        if (source) {
          source.src = videoSrc;
        }
        video.src = videoSrc;
        if (posterSrc) video.poster = posterSrc;
        video.load();
      }

      const kickerEl = modal.querySelector('.cert-modal-heading .card-kicker');
      if (kickerEl) {
        if (kickerI18n) kickerEl.setAttribute('data-i18n', kickerI18n);
        if (kicker) kickerEl.innerHTML = kicker;
      }

      const titleEl = modal.querySelector('#modal-title-project-video, .cert-modal-heading h3');
      if (titleEl) {
        if (titleI18n) titleEl.setAttribute('data-i18n', titleI18n);
        if (title) titleEl.textContent = title;
      }

      const assetEl = modal.querySelector('.cert-id-code');
      if (assetEl && asset) {
        assetEl.textContent = asset;
      }

      const demoBtn = modal.querySelector('.modal-demo-btn, .modal-footer-actions .button-primary');
      if (demoBtn) {
        if (demoUrl) {
          demoBtn.href = demoUrl;
          demoBtn.style.display = 'inline-flex';
        } else {
          demoBtn.style.display = 'none';
        }
        const demoSpan = demoBtn.querySelector('span:first-child');
        if (demoSpan) {
          if (demoI18n) demoSpan.setAttribute('data-i18n', demoI18n);
          demoSpan.textContent = demoLabel;
        }
      }

      const repoBtn = modal.querySelector('.modal-repo-btn, .modal-footer-actions .button-ghost');
      if (repoBtn) {
        if (repoUrl) {
          repoBtn.href = repoUrl;
          repoBtn.style.display = 'inline-flex';
        } else {
          repoBtn.style.display = 'none';
        }
      }
    }

    const currentLang = document.documentElement.lang || 'en';
    modal.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[currentLang] && i18n[currentLang][key] !== undefined) {
        el.innerHTML = i18n[currentLang][key];
      }
    });
    lastFocusedElement = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    syncLenisScrollState();
    const video = modal.querySelector('video');
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    const closeBtn = modal.querySelector('.cert-modal-close, .modal-close');
    if (closeBtn) closeBtn.focus();
  };

  const closeCertModal = (modal) => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    const video = modal.querySelector('video');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    if (!document.querySelector('.cert-modal.is-open, .modal.is-open')) {
      body.classList.remove('modal-open');
    }
    syncLenisScrollState();
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      // Don't intercept clicks on outbound action links
      if (event.target.closest('a')) return;
      event.preventDefault();
      event.stopPropagation();
      const targetId = trigger.getAttribute('data-open-modal');
      if (targetId) openCertModal(targetId, trigger);
    });

    trigger.addEventListener('keydown', (event) => {
      if (event.target.closest('a')) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        const targetId = trigger.getAttribute('data-open-modal');
        if (targetId) openCertModal(targetId, trigger);
      }
    });
  });

  // Dedicated smooth trigger for View CV button
  const heroCvBtn = document.querySelector('.hero-cv-btn');
  if (heroCvBtn) {
    heroCvBtn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openCertModal('cv-modal');
    });
  }

  // Handle close buttons inside any modal
  document.querySelectorAll('.cert-modal [data-close-modal], .modal [data-close-modal], .cert-modal-close, .modal-close').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const modal = btn.closest('.cert-modal, .modal');
      closeCertModal(modal);
    });
  });

  // Handle backdrop clicks and trap focus inside modals
  document.querySelectorAll('.cert-modal, .modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal || event.target.hasAttribute('data-close-modal') || event.target.classList.contains('cert-modal-backdrop') || event.target.classList.contains('modal-backdrop')) {
        closeCertModal(modal);
      }
    });

    modal.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusables = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  });

  // Global Escape key to close any active modal
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const activeModal = document.querySelector('.cert-modal.is-open, .modal.is-open');
      if (activeModal) closeCertModal(activeModal);
    }
  });

  const form = document.getElementById('contact-form');
  if (form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const fields = form.querySelectorAll('[required]');
    const alerts = form.querySelectorAll('.form-status-alert');
    const showStatus = (state) => {
      if (state !== 'error') {
        form.querySelectorAll('.draft-links a').forEach(link => link.removeAttribute('href'));
      }
      alerts.forEach(alert => {
        alert.hidden = !alert.classList.contains('form-status-' + state);
      });
    };

    form.addEventListener('input', (event) => {
      event.target.setCustomValidity('');
      if (!submitBtn.disabled) showStatus(null);
    });

    // Only prepare a draft on failure. The visitor chooses whether to open it.
    const prepareDraft = (data) => {
      const to = document.querySelector('.contact-direct a[href^="mailto:"]').href.slice(7);
      const subject = data.get('subject');
      const body = data.get('message') + '\n\n' + data.get('name') + ' <' + data.get('email') + '>';
      const params = new URLSearchParams({ view: 'cm', fs: '1', to, su: subject, body });
      form.querySelector('[data-i18n="form-gmail"]').href = 'https://mail.google.com/mail/?' + params;
      form.querySelector('[data-i18n="form-mail"]').href =
        'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submitBtn.disabled || form.elements.botcheck.checked) return;
      for (const field of fields) {
        field.value = field.value.trim();
        if (!field.value) {
          field.setCustomValidity(i18n[document.documentElement.lang === 'ar' ? 'ar' : 'en']['form-blank']);
          field.reportValidity();
          return;
        }
      }
      const data = new FormData(form);
      submitBtn.disabled = true;
      fields.forEach(field => { field.readOnly = true; });
      showStatus('loading');
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
          signal: controller.signal
        });
        if (!response.ok || (await response.json()).success !== true) {
          throw new Error('Unconfirmed form submission');
        }
        form.reset();
        showStatus('success');
      } catch {
        prepareDraft(data);
        showStatus('error');
      } finally {
        clearTimeout(timeout);
        fields.forEach(field => { field.readOnly = false; });
        submitBtn.disabled = false;
      }
    });
  }

  // Graceful Image Fallback Handler for GitHub Pages & Local Paths
  document.querySelectorAll('.skill-tech-icon, .freelance-platform-img, .footer-btn-icon').forEach((img) => {
    img.addEventListener('error', function () {
      if (this.dataset.fallbackTried) return;
      this.dataset.fallbackTried = 'true';
      const src = this.getAttribute('src');
      if (!src) return;
      if (src.startsWith('icons/') || src.startsWith('./icons/')) {
        this.src = src.replace(/^(\.\/)?icons\//, '');
      } else {
        this.src = 'icons/' + src.replace(/^\.\//, '');
      }
    });
  });

  // =========================================================================
  // LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER + INTERACTIVE PORTFOLIO EFFECTS
  // =========================================================================

  // 1. Mark modals and overlay menus with data-lenis-prevent so inner scrolling works natively
  document.querySelectorAll('.cert-modal, .cert-modal-dialog, .cert-modal-body, .modal, .mobile-menu-overlay, .mobile-menu-drawer, .curved-overlay-menu, .curved-overlay-inner').forEach((el) => {
    el.setAttribute('data-lenis-prevent', '');
  });

  // 2. Initialize AOS (Animate On Scroll) & Lenis + Sync with GSAP ScrollTrigger
  if (typeof window.AOS !== 'undefined') {
    window.AOS.init({
      duration: 800,
      once: false,
      mirror: true,
      offset: 80,
      easing: 'ease-out-cubic'
    });
  }

  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) => !!(node && node.closest && node.closest('.cert-modal, .modal, .mobile-menu-overlay, .curved-overlay-menu'))
    });

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on('scroll', () => {
        window.ScrollTrigger.update();
      });
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  // 3. Hero Drawn SVG Signature Animation (stroke-dashoffset)
  const sigWrap = document.querySelector('.hero-signature-wrap');
  const sigPaths = document.querySelectorAll('.hero-signature-svg .sig-path');
  const sigDot = document.querySelector('.hero-signature-svg .sig-dot');

  const initSignaturePaths = () => {
    sigPaths.forEach((path) => {
      if (typeof path.getTotalLength !== 'function') return;
      if (prefersReducedMotion) {
        path.style.strokeDasharray = 'none';
        path.style.strokeDashoffset = '0';
        return;
      }
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
    });
    if (sigDot) sigDot.style.opacity = prefersReducedMotion ? '1' : '0';
  };

  let sigLoopTl = null;
  const playSignatureAnimation = () => {
    if (prefersReducedMotion || !sigPaths.length || typeof window.gsap === 'undefined') return;
    if (sigLoopTl) sigLoopTl.kill();
    initSignaturePaths();
    const sigSvg = document.querySelector('.hero-signature-svg');
    if (sigSvg) window.gsap.set(sigSvg, { opacity: 1 });

    // Loop: draw (2.2s) -> hold (2.5s) -> fade out (0.6s) -> 0.8s pause -> repeat forever
    const tl = window.gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
    const drawTimings = [
      { start: 0, duration: 0.9 },
      { start: 0.7, duration: 0.9 },
      { start: 1.5, duration: 0.7 }
    ];
    sigPaths.forEach((path, idx) => {
      const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 0;
      const timing = drawTimings[Math.min(idx, drawTimings.length - 1)];
      tl.fromTo(
        path,
        { strokeDashoffset: len },
        { strokeDashoffset: 0, duration: timing.duration, ease: 'power2.inOut' },
        timing.start
      );
    });
    if (sigDot) {
      tl.fromTo(
        sigDot,
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' },
        1.9
      );
    }
    if (sigSvg) {
      tl.fromTo(sigSvg, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: 'power1.inOut' }, 4.7);
    }
    sigLoopTl = tl;
  };

  initSignaturePaths();
  if (sigWrap) {
    sigWrap.addEventListener('mouseenter', playSignatureAnimation);
    sigWrap.addEventListener('click', playSignatureAnimation);
  }

  // 4. Curved Preloader Reveal with the standalone OE monogram draw sequence
  const preloader = document.getElementById('preloader');
  const preloaderLogoSvg = document.querySelector('.preloader-logo-svg');
  const preloaderLogoPaths = preloader ? preloader.querySelectorAll('.preloader-logo-path') : [];
  const preloaderLogoNodes = preloader ? preloader.querySelectorAll('.preloader-logo-node') : [];
  const preloaderCurvePath = document.getElementById('preloader-curve-path');
  const heroTextEls = document.querySelectorAll('.hero h1, .hero-role, .hero-usp');

  if (typeof window.gsap !== 'undefined' && heroTextEls.length && !prefersReducedMotion) {
    window.gsap.set(heroTextEls, {
      opacity: 0,
      y: 25,
      filter: 'blur(8px)'
    });
  }

  // Continuous GSAP breathing + shimmer loop on Hero name ("Omar Ebied.")
  let heroNameLoopStarted = false;
  const startHeroNameLoop = () => {
    if (prefersReducedMotion || heroNameLoopStarted || typeof window.gsap === 'undefined') return;
    heroNameLoopStarted = true;
    const heroNameFx = document.querySelector('.hero-name-fx');
    const heroNameLast = document.querySelector('.hero-name-last, .hero h1 em');
    if (heroNameFx) {
      window.gsap.fromTo(
        heroNameFx,
        { y: 0, scale: 1 },
        {
          y: -6,
          scale: 1.022,
          duration: 1.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        }
      );
    }
    if (heroNameLast) {
      window.gsap.fromTo(
        heroNameLast,
        { backgroundPosition: '0% 50%' },
        {
          backgroundPosition: '220% 50%',
          duration: 2.8,
          ease: 'none',
          repeat: -1
        }
      );
    }
  };
  startHeroNameLoop();

  let heroTextRevealed = false;
  const revealHeroText = () => {
    if (heroTextRevealed) return;
    heroTextRevealed = true;
    if (typeof window.gsap !== 'undefined' && heroTextEls.length) {
      window.gsap.to(heroTextEls, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        overwrite: true,
        clearProps: 'filter,transform'
      });
    }
    startHeroNameLoop();
    playSignatureAnimation();
  };

  let preloaderFinished = false;
  const finishPreloader = () => {
    if (preloaderFinished) return;
    preloaderFinished = true;
    if (preloader) preloader.classList.add('is-done');
    revealHeroText();
    if (typeof window.ScrollTrigger !== 'undefined') {
      setTimeout(() => window.ScrollTrigger.refresh(), 80);
    }
    if (typeof window.AOS !== 'undefined') {
      setTimeout(() => window.AOS.refreshHard(), 100);
    }
  };

  if (preloader && typeof window.gsap !== 'undefined' && !prefersReducedMotion) {
    preloader.classList.add('is-active');
    // Hard timeout keeps a failed timeline from blocking the page.
    setTimeout(finishPreloader, 3800);

    const preTl = window.gsap.timeline({
      onComplete: finishPreloader
    });

    preTl.timeScale(1.65);
    preloaderLogoPaths.forEach((path) => {
      if (typeof path.getTotalLength !== 'function') return;
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });
    if (preloaderLogoNodes.length) {
      window.gsap.set(preloaderLogoNodes, { opacity: 0, scale: 0.2 });
    }

    if (preloaderLogoSvg) {
      preTl.fromTo(
        preloaderLogoSvg,
        { opacity: 0, scale: 0.86, y: 10 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out'
        },
        0
      );
    }

    if (preloaderLogoPaths.length) {
      preTl.to(
        preloaderLogoPaths,
        { strokeDashoffset: 0, duration: 0.82, stagger: 0.12, ease: 'power2.inOut' },
        0.06
      );
    }
    if (preloaderLogoNodes.length) {
      preTl.to(
        preloaderLogoNodes,
        { opacity: 1, scale: 1, duration: 0.32, stagger: 0.045, ease: 'power2.out' },
        1.15
      );
    }

    preTl
      .to(
        preloader,
        {
          yPercent: -100,
          duration: 0.95,
          ease: 'power3.inOut',
          onStart: () => {
            setTimeout(revealHeroText, 125);
          }
        },
        '+=0.12'
      );

    if (preloaderCurvePath) {
      preTl.to(
        preloaderCurvePath,
        {
          attr: { d: 'M0,0 L1440,0 L1440,0 Q720,0 0,0 Z' },
          duration: 0.95,
          ease: 'power3.inOut'
        },
        '-=0.95'
      );
    }
  } else {
    finishPreloader();
  }

  // 5. Starfield Background Canvas (Smooth Slow Drift + Dark/Light Mode Adaptive)
  const starCanvas = document.getElementById('starfield');
  if (starCanvas && starCanvas.getContext) {
    const ctx = starCanvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      starCanvas.width = width * dpr;
      starCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const starCount = width < 700 ? 55 : 95;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.45,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14 - 0.05,
      baseAlpha: Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.005,
      isEmerald: Math.random() < 0.38
    }));

    const renderStars = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = body.classList.contains('light-mode');

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.speed;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        const twinkle = 0.65 + 0.35 * Math.sin(s.phase);
        const alpha = s.baseAlpha * twinkle * (isLight ? 0.42 : 0.85);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        if (s.isEmerald) {
          ctx.fillStyle = isLight
            ? `rgba(35, 83, 71, ${alpha * 0.75})`
            : `rgba(142, 182, 155, ${alpha})`;
        } else {
          ctx.fillStyle = isLight
            ? `rgba(5, 31, 32, ${alpha * 0.65})`
            : `rgba(218, 241, 222, ${alpha * 0.85})`;
        }
        ctx.fill();
      }
      if (!document.hidden) {
        starAnimationId = requestAnimationFrame(renderStars);
      }
    };
    let starAnimationId = requestAnimationFrame(renderStars);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (starAnimationId) {
          cancelAnimationFrame(starAnimationId);
          starAnimationId = null;
        }
      } else {
        if (!starAnimationId) {
          starAnimationId = requestAnimationFrame(renderStars);
        }
      }
    });
  }

  // 6. Magnetic Buttons (Desktop Only)
  const isDesktopPointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (isDesktopPointer && typeof window.gsap !== 'undefined') {
    // Magnetic Effect on primary buttons, social buttons, and floating menu button (excluding theme/lang/mobile toggles)
    const magneticElements = document.querySelectorAll(
      '.hero-cv-btn, #contact-submit-btn, .qi-cta-btn, .footer-social-btn, .footer-pill-btn, .floating-menu-btn, .site-header .brand'
    );
    magneticElements.forEach((el) => {
      if (el.classList.contains('theme-toggle') || el.classList.contains('lang-toggle') || el.classList.contains('mobile-toggle-btn')) {
        return;
      }
      const resetMagnetic = () => {
        window.gsap.killTweensOf(el);
        window.gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform'
        });
      };
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        window.gsap.to(el, {
          x: dx * 0.24,
          y: dy * 0.24,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
      el.addEventListener('mouseleave', resetMagnetic);
      el.addEventListener('blur', resetMagnetic);
    });
  }

  // 7. Glowing Scroll-Scrubbed Timeline (Education & Experience)
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    document.querySelectorAll('.timeline-wrapper').forEach((wrapper) => {
      const fill = wrapper.querySelector('.timeline-rail-fill');
      const dot = wrapper.querySelector('.timeline-rail-dot');
      if (fill) {
        window.gsap.fromTo(
          fill,
          { height: '0%' },
          {
            height: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: 0.4
            }
          }
        );
      }
      if (dot) {
        window.gsap.fromTo(
          dot,
          { top: '0%' },
          {
            top: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: 0.4
            }
          }
        );
      }
    });
  }

  // 8. Sticky Project Counter (01., 02., 03.) & Floating Hover Preview Image
  const stickyNumEl = document.getElementById('project-sticky-num');
  const stickyLabelEl = document.getElementById('project-sticky-label');
  const allProjectCards = [...document.querySelectorAll('#projects .project-card')];
  const stickyTotalEl = document.querySelector('.sticky-counter-total');
  const stickyDotsEl = document.querySelector('.sticky-counter-dots');
  const formatProjectNumber = (number) => String(number).padStart(2, '0');
  const stickyDots = allProjectCards.map((_, index) => {
    const dot = document.createElement('span');
    dot.className = 'sticky-dot';
    dot.classList.toggle('active', index === 0);
    return dot;
  });
  if (stickyTotalEl) stickyTotalEl.textContent = `/ ${formatProjectNumber(allProjectCards.length)}`;
  stickyDotsEl?.replaceChildren(...stickyDots);
  let activeProjectIndex = 0;

  const getLocalizedProjectTitle = (card) => {
    if (!card) return '';
    const h3 = card.querySelector('h3');
    const i18nKey = h3 ? h3.getAttribute('data-i18n') : null;
    const currentLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    if (i18nKey && i18n[currentLang] && i18n[currentLang][i18nKey]) {
      return i18n[currentLang][i18nKey];
    }
    return h3 ? h3.textContent.trim() : '';
  };

  const setActiveProjectCounter = (index, forceUpdate = false) => {
    if (!allProjectCards.length) return;
    const clampedIdx = Math.max(0, Math.min(allProjectCards.length - 1, index));
    const card = allProjectCards[clampedIdx];
    if (card.hidden) return;
    const shown = allProjectCards.filter(item => !item.hidden);
    if (stickyTotalEl) stickyTotalEl.textContent = '/ ' + formatProjectNumber(shown.length);
    stickyDots.forEach((dot,i) => dot.hidden = allProjectCards[i].hidden);
    const numStr = `${formatProjectNumber(shown.indexOf(card) + 1)}.`;
    const h3 = card.querySelector('h3');
    const i18nKey = h3 ? h3.getAttribute('data-i18n') : null;
    const titleText = getLocalizedProjectTitle(card);
    const prevIdx = activeProjectIndex;
    activeProjectIndex = clampedIdx;

    if (stickyNumEl && stickyNumEl.textContent !== numStr) {
      const slideOffset = clampedIdx >= prevIdx ? -14 : 14;
      if (typeof window.gsap !== 'undefined' && !prefersReducedMotion) {
        window.gsap.killTweensOf(stickyNumEl);
        window.gsap.fromTo(
          stickyNumEl,
          { y: slideOffset, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.28,
            ease: 'power2.out',
            onStart: () => {
              stickyNumEl.textContent = numStr;
            }
          }
        );
      } else {
        stickyNumEl.textContent = numStr;
      }
    }

    if (stickyLabelEl) {
      if (i18nKey) {
        stickyLabelEl.setAttribute('data-i18n', i18nKey);
      }
      if ((titleText && stickyLabelEl.textContent !== titleText) || forceUpdate) {
        stickyLabelEl.textContent = titleText;
      }
    }

    stickyDots.forEach((d, idx) => d.classList.toggle('active', idx === clampedIdx));
  };

  const updateProjectIndexFromViewport = (forceUpdate = false) => {
    if (!allProjectCards.length) return;
    const viewportCenter = window.innerHeight * 0.5;
    let bestIndex = activeProjectIndex;
    let minDistance = Infinity;

    for (let i = 0; i < allProjectCards.length; i++) {
      if (allProjectCards[i].hidden) continue;
      const rect = allProjectCards[i].getBoundingClientRect();
      let distance;
      if (viewportCenter >= rect.top && viewportCenter <= rect.bottom) {
        const cardCenter = (rect.top + rect.bottom) * 0.5;
        distance = Math.abs(cardCenter - viewportCenter) * 0.01;
      } else {
        distance = Math.min(Math.abs(rect.top - viewportCenter), Math.abs(rect.bottom - viewportCenter));
      }
      if (distance < minDistance) {
        minDistance = distance;
        bestIndex = i;
      }
    }

    setActiveProjectCounter(bestIndex, forceUpdate);
  };

  syncProjectCounterLanguage = () => {
    setActiveProjectCounter(activeProjectIndex, true);
  };

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    allProjectCards.forEach((card, index) => {
      window.ScrollTrigger.create({
        trigger: card,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: () => setActiveProjectCounter(index),
        onEnterBack: () => setActiveProjectCounter(index),
        onLeaveBack: () => {
          if (index > 0) setActiveProjectCounter(index - 1);
        }
      });
    });
  }

  window.addEventListener('projectsfiltered', () => updateProjectIndexFromViewport(true));
  let projectCounterRaf = null;
  const handleProjectCounterScroll = () => {
    if (!projectCounterRaf) {
      projectCounterRaf = requestAnimationFrame(() => {
        updateProjectIndexFromViewport(false);
        projectCounterRaf = null;
      });
    }
  };

  window.addEventListener('scroll', handleProjectCounterScroll, { passive: true });
  window.addEventListener('resize', () => updateProjectIndexFromViewport(true), { passive: true });
  if (lenis && typeof lenis.on === 'function') {
    lenis.on('scroll', handleProjectCounterScroll);
  }
  updateProjectIndexFromViewport(true);

  // Floating Hover Image Preview on Project Titles
  const hoverPreview = document.getElementById('project-hover-preview');
  const hoverPreviewImg = document.getElementById('project-hover-preview-img');
  const hoverPreviewTag = document.getElementById('project-hover-preview-tag');
  const projectHoverTitles = document.querySelectorAll('.project-hover-title');

  if (hoverPreview && isDesktopPointer && typeof window.gsap !== 'undefined') {
    const previewX = window.gsap.quickTo(hoverPreview, 'left', { duration: 0.25, ease: 'power3.out' });
    const previewY = window.gsap.quickTo(hoverPreview, 'top', { duration: 0.25, ease: 'power3.out' });

    window.addEventListener(
      'mousemove',
      (e) => {
        if (hoverPreview.classList.contains('is-visible')) {
          previewX(e.clientX);
          previewY(e.clientY);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'scroll',
      () => {
        if (hoverPreview.classList.contains('is-visible')) {
          hoverPreview.classList.remove('is-visible');
        }
      },
      { passive: true }
    );

    projectHoverTitles.forEach((titleEl) => {
      titleEl.addEventListener('mouseenter', (e) => {
        const imgSrc = titleEl.getAttribute('data-preview-img');
        const tagText = titleEl.getAttribute('data-preview-tag') || 'View Project ↗';
        if (hoverPreviewImg && imgSrc) hoverPreviewImg.src = imgSrc;
        if (hoverPreviewTag) hoverPreviewTag.textContent = tagText;
        previewX(e.clientX);
        previewY(e.clientY);
        hoverPreview.classList.add('is-visible');
      });
      titleEl.addEventListener('mouseleave', () => {
        hoverPreview.classList.remove('is-visible');
      });
    });
  }

  // 9. Curved Fullscreen Overlay Menu (Hamburger Button + Curved Drop + Staggered Links)
  const floatingMenuBtn = document.getElementById('floating-menu-btn');
  const curvedOverlayMenu = document.getElementById('curved-overlay-menu');
  const curvedOverlayClose = document.getElementById('curved-overlay-close');
  const curvedOverlayPath = document.getElementById('curved-overlay-path');
  const curvedNavItems = document.querySelectorAll('.curved-nav-item');

  const setCurvedMenu = (open) => {
    if (!curvedOverlayMenu || isCurvedMenuOpen === open) return;
    isCurvedMenuOpen = open;
    if (floatingMenuBtn) {
      floatingMenuBtn.classList.toggle('is-open', open);
      floatingMenuBtn.setAttribute('aria-expanded', String(open));
    }
    curvedOverlayMenu.setAttribute('aria-hidden', String(!open));
    syncLenisScrollState();

    if (typeof window.gsap !== 'undefined') {
      if (open) {
        curvedOverlayMenu.classList.add('is-open');
        if (curvedOverlayPath) {
          window.gsap.set(curvedOverlayPath, {
            attr: { d: 'M0,0 L1440,0 L1440,60 Q720,180 0,60 Z' }
          });
        }
        window.gsap.to(curvedOverlayMenu, {
          y: '0%',
          duration: 0.75,
          ease: 'power4.out'
        });
        if (curvedOverlayPath) {
          window.gsap.to(curvedOverlayPath, {
            attr: { d: 'M0,0 L1440,0 L1440,0 Q720,0 0,0 Z' },
            duration: 0.85,
            ease: 'power3.out'
          });
        }
        window.gsap.fromTo(
          curvedNavItems,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.055,
            delay: 0.18,
            ease: 'power3.out'
          }
        );
      } else {
        if (curvedOverlayPath) {
          window.gsap.to(curvedOverlayPath, {
            attr: { d: 'M0,0 L1440,0 L1440,50 Q720,170 0,50 Z' },
            duration: 0.35,
            ease: 'power2.in'
          });
        }
        window.gsap.to(curvedOverlayMenu, {
          y: '-105%',
          duration: 0.65,
          ease: 'power4.inOut',
          onComplete: () => {
            curvedOverlayMenu.classList.remove('is-open');
          }
        });
      }
    } else {
      curvedOverlayMenu.classList.toggle('is-open', open);
      curvedOverlayMenu.style.transform = open ? 'translateY(0%)' : 'translateY(-105%)';
    }
  };

  if (floatingMenuBtn) {
    floatingMenuBtn.addEventListener('click', () => setCurvedMenu(!isCurvedMenuOpen));
  }
  if (curvedOverlayClose) {
    curvedOverlayClose.addEventListener('click', () => setCurvedMenu(false));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isCurvedMenuOpen) {
      setCurvedMenu(false);
    }
  });

  // Smooth anchor navigation via Lenis (closes mobile & curved menus automatically)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        if (mobileMenu && mobileMenu.classList.contains('is-open')) {
          setMobileMenu(false);
        }
        if (isCurvedMenuOpen) {
          setCurvedMenu(false);
        }
        if (lenis) {
          lenis.scrollTo(targetEl, {
            offset: href === '#home' ? 0 : -92,
            duration: 1.2
          });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // 11. Smooth Blur-Slide Animation for Section Headings (h2) on Scroll
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    window.gsap.registerPlugin(window.ScrollTrigger);

    const sectionTitles = document.querySelectorAll('h2.section-title, .contact-copy h2');
    sectionTitles.forEach((heading) => {
      window.gsap.fromTo(
        heading,
        {
          opacity: 0,
          y: 25,
          filter: 'blur(8px)'
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'filter,transform',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }

  // 11b. Global Ambient Mouse Spotlight (Halo) — GPU-accelerated translate3d
  const globalMouseGlow = document.getElementById('global-mouse-glow');
  if (globalMouseGlow && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseGlowRaf = null;
    let targetX = -1000;
    let targetY = -1000;
    const updateMouseGlowPos = () => {
      globalMouseGlow.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      mouseGlowRaf = null;
    };
    window.addEventListener(
      'mousemove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!mouseGlowRaf) {
          mouseGlowRaf = requestAnimationFrame(updateMouseGlowPos);
        }
      },
      { passive: true }
    );
    document.addEventListener('mouseleave', () => {
      globalMouseGlow.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      globalMouseGlow.style.opacity = '1';
    });
  }

  // 12. Top Scroll Progress Bar (Smooth scaleX from 0 to 1)
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  if (scrollProgressBar) {
    let progressRaf = null;
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollTop / docHeight));
      scrollProgressBar.style.transform = `scaleX(${progress})`;
      progressRaf = null;
    };

    const onScrollProgress = () => {
      if (!progressRaf) {
        progressRaf = requestAnimationFrame(updateScrollProgress);
      }
    };

    window.addEventListener('scroll', onScrollProgress, { passive: true });
    window.addEventListener('resize', onScrollProgress, { passive: true });
    if (lenis && typeof lenis.on === 'function') {
      lenis.on('scroll', onScrollProgress);
    }
    updateScrollProgress();
  }

  // 13. Spotlight Mouse Tracking & Zero-Latency 3D Perspective Tilt on Project, Skill, Certificate, Achievement & Education Cards (Desktop Only)
  const tiltCardSelector = '.project-card, .skill-item-card, .certificate-card, .achievement-card, .education-card';
  const tiltCards = document.querySelectorAll(tiltCardSelector);
  tiltCards.forEach((card) => {
    const canTilt = isDesktopPointer && !prefersReducedMotion;
    let resetTimer = null;

    const clearInlineTilt = () => {
      // Hand control back to CSS / GSAP reveal once the card is flat again
      if (card.matches(':hover')) return;
      card.style.removeProperty('transform');
      card.style.removeProperty('transition');
      card.style.removeProperty('will-change');
    };

    let cardRect = null;
    card.addEventListener('mouseenter', () => {
      cardRect = card.getBoundingClientRect();
      if (!canTilt) return;
      if (resetTimer) {
        clearTimeout(resetTimer);
        resetTimer = null;
      }
      // Kill any active GSAP transform tweens so they can't fight the direct style updates
      if (window.gsap) window.gsap.killTweensOf(card, 'transform,x,y,scale,rotateX,rotateY,rotation');
      // Strip the transform transition inline (!important) so CSS / AOS / .reveal cannot delay mouse tracking
      card.style.setProperty('transition', 'border-color 0.3s ease, box-shadow 0.3s ease', 'important');
      card.style.setProperty('will-change', 'transform', 'important');
    });

    card.addEventListener(
      'mousemove',
      (e) => {
        if (!cardRect) cardRect = card.getBoundingClientRect();
        const x = e.clientX - cardRect.left;
        const y = e.clientY - cardRect.top;
        // Inner spotlight coordinates
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');

        if (!canTilt) return;
        const centerX = cardRect.width / 2;
        const centerY = cardRect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -9;
        const rotateY = ((x - centerX) / centerX) * 9;
        card.style.setProperty(
          'transform',
          'perspective(900px) translateY(-6px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) scale3d(1.015, 1.015, 1.015)',
          'important'
        );
      },
      { passive: true }
    );

    card.addEventListener('mouseleave', () => {
      cardRect = null;
      if (!canTilt) return;
      // Smooth transition ONLY for the reset back to flat
      card.style.setProperty(
        'transition',
        'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
        'important'
      );
      card.style.setProperty(
        'transform',
        'perspective(900px) translateY(0px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        'important'
      );
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(clearInlineTilt, 520);
    });
  });

  // 14. Projects Section Scroll Reveal (Repeatable GSAP ScrollTrigger + AOS Sync, Never Stuck Hidden)
  const projectsSection = document.getElementById('projects');
  const projectCards = document.querySelectorAll('#projects .project-card');

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && projectCards.length && !prefersReducedMotion) {
    projectCards.forEach((card, index) => {
      window.ScrollTrigger.create({
        trigger: card,
        start: 'top 88%',
        end: 'bottom 15%',
        onEnter: () => {
          window.gsap.fromTo(
            card,
            { opacity: 0, y: 42, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              delay: index * 0.06,
              ease: 'power3.out',
              overwrite: 'auto',
              clearProps: 'transform'
            }
          );
        },
        onEnterBack: () => {
          window.gsap.fromTo(
            card,
            { opacity: 0, y: -32, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: 'power3.out',
              overwrite: 'auto',
              clearProps: 'transform'
            }
          );
        }
      });
    });
  } else if (projectCards.length) {
    projectCards.forEach((card) => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
  }

  // 15. Thumbnail Zoom on Project Cards (the 3D tilt itself lives in the unified zero-latency handler in section 13)
  projectCards.forEach((card) => {
    const visualTargets = card.querySelectorAll('.mockup-porto-img, .device-mockup');
    if (!visualTargets.length) return;

    card.addEventListener('mouseenter', () => {
      if (isDesktopPointer && typeof window.gsap !== 'undefined' && !prefersReducedMotion) {
        window.gsap.to(visualTargets, {
          scale: 1.035,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      if (typeof window.gsap !== 'undefined') {
        window.gsap.to(visualTargets, {
          scale: 1,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    });
  });

  // 16. Directional Button Hover Fill (Magnetic Ripple from Cursor Entry)
  const directionalBtns = document.querySelectorAll(
    '.hero-cv-btn, .project-live-btn, .project-repo-btn, #contact-submit-btn, .qi-cta-btn, .cert-btn, .cert-modal-btn'
  );
  directionalBtns.forEach((btn) => {
    btn.classList.add('directional-btn');
    let btnRect = null;
    btn.addEventListener('mouseenter', () => {
      btnRect = btn.getBoundingClientRect();
    }, { passive: true });
    btn.addEventListener('mousemove', (e) => {
      if (!btnRect) btnRect = btn.getBoundingClientRect();
      const x = e.clientX - btnRect.left;
      const y = e.clientY - btnRect.top;
      btn.style.setProperty('--btn-x', `${x}px`);
      btn.style.setProperty('--btn-y', `${y}px`);
    }, { passive: true });
    btn.addEventListener('mouseleave', () => {
      btnRect = null;
    }, { passive: true });
  });

  // 17. Animated Number Counters on Scroll (Stats & Skill Tab Counts; Excludes Project Index & Terminal Code)
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    const arDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    const formatCountVal = (num, useArabicDigits) => {
      const str = String(Math.round(num));
      if (!useArabicDigits) return str;
      return str.replace(/\d/g, (d) => arDigits[Number(d)] || d);
    };

    const countElements = document.querySelectorAll('[data-count-target]');
    countElements.forEach((el) => {
      const targetVal = parseFloat(el.getAttribute('data-count-target') || '0');
      if (isNaN(targetVal) || targetVal <= 0) return;
      const suffixHtml = el.getAttribute('data-count-suffix') || '';
      const i18nKey = el.getAttribute('data-i18n');

      const counterState = { val: 0 };
      window.ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          const isAr = document.documentElement.lang === 'ar' && !!i18nKey;
          window.gsap.fromTo(
            counterState,
            { val: 0 },
            {
              val: targetVal,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                const useAr = document.documentElement.lang === 'ar' && !!i18nKey;
                el.innerHTML = `${formatCountVal(counterState.val, useAr)}${suffixHtml}`;
              },
              onComplete: () => {
                const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
                if (i18nKey && i18n[lang] && i18n[lang][i18nKey] !== undefined) {
                  el.innerHTML = i18n[lang][i18nKey];
                } else {
                  el.innerHTML = `${formatCountVal(targetVal, isAr)}${suffixHtml}`;
                }
              }
            }
          );
        }
      });
    });
  }

  // 18. GSAP + ScrollTrigger Staggered Reveal Animations for Skills & Certificates
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    // Certificate cards staggered reveal
    const certCards = window.gsap.utils.toArray('.certificate-card');
    if (certCards.length) {
      window.gsap.fromTo(
        certCards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.certificates-grid',
            start: 'top 88%',
            once: true
          }
        }
      );
    }

    window.addEventListener(
      'load',
      () => {
        window.ScrollTrigger.refresh();
      },
      { once: true }
    );
  }

  // 17. Re-sync scroll-triggered animations with the compact section spacing after layout settles
  const refreshScrollLayout = () => {
    if (typeof window.ScrollTrigger !== 'undefined') window.ScrollTrigger.refresh();
    if (typeof window.AOS !== 'undefined' && typeof window.AOS.refresh === 'function') window.AOS.refresh();
  };
  if (document.readyState === 'complete') {
    setTimeout(refreshScrollLayout, 120);
  } else {
    window.addEventListener('load', () => setTimeout(refreshScrollLayout, 120), { once: true });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => setTimeout(refreshScrollLayout, 60));
  }
  // Final safety refresh once the preloader reveal has finished and the hero has its final height
  setTimeout(refreshScrollLayout, 4200);
  let refreshResizeTimer = null;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(refreshResizeTimer);
      refreshResizeTimer = setTimeout(refreshScrollLayout, 200);
    },
    { passive: true }
  );
})();

/* === PHASE 1: SERVICES CANVAS ANIMATION === */
(() => {
  const initServicesCanvas = () => {
    const canvas = document.getElementById('services-canvas');
    const section = document.getElementById('services');
    if (!canvas || !section || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationId = null;
    let isVisible = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 200);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const isMobile = () => window.innerWidth < 768;
    let particles = [];

    const initParticles = () => {
      const nodeCount = isMobile() ? 22 : 44;
      particles = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (prefersReduced ? 0.08 : 0.35),
        vy: (Math.random() - 0.5) * (prefersReduced ? 0.08 : 0.35),
        radius: Math.random() * 1.5 + 1.2,
        baseAlpha: Math.random() * 0.35 + 0.25
      }));
    };

    resize();
    initParticles();

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.body.classList.contains('light-mode');
      const connectionDist = isMobile() ? 85 : 120;

      // Update & Draw Nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(22, 56, 50, ${p.baseAlpha * 0.7})`
          : `rgba(142, 182, 155, ${p.baseAlpha})`;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const lineAlpha = (1 - dist / connectionDist) * (isLight ? 0.12 : 0.2);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isLight
              ? `rgba(22, 56, 50, ${lineAlpha})`
              : `rgba(142, 182, 155, ${lineAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      if (isVisible && !document.hidden) {
        animationId = requestAnimationFrame(render);
      } else {
        animationId = null;
      }
    };

    const start = () => {
      if (!animationId && !document.hidden) {
        animationId = requestAnimationFrame(render);
      }
    };

    const stop = () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    // IntersectionObserver to auto-pause when scrolled out of view
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              start();
            } else {
              stop();
            }
          });
        },
        { threshold: 0.05 }
      );
      observer.observe(section);
    } else {
      isVisible = true;
      start();
    }

    // Auto-pause when browser tab is inactive / minimized
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else if (isVisible) {
        start();
      }
    });

    // Window resize handler with debounce
    let resizeTimer = null;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          resize();
          initParticles();
        }, 150);
      },
      { passive: true }
    );
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServicesCanvas);
  } else {
    initServicesCanvas();
  }
})();

/* ========================================================================= */
/* === PHASE 2: GSAP 3D LAYERED PARALLAX === */
/* ========================================================================= */
(() => {
  const initPortfolioShowcaseParallax = () => {
    const showcase = document.querySelector('.portfolio-showcase');
    if (!showcase) return;

    const frame = showcase.querySelector('.device-frame') || showcase.querySelector('.showcase-device-frame');
    const screenshot = showcase.querySelector('.showcase-screenshot-layer');
    const hotspots = showcase.querySelectorAll('.ui-hotspot');
    const navBtns = showcase.querySelectorAll('.showcase-nav-btn');
    const addressText = showcase.querySelector('#showcase-address-text');

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = () => window.innerWidth > 768 && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // ScrollTrigger Entrance & Elevation
    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && !prefersReduced) {
      window.ScrollTrigger.create({
        trigger: showcase,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          if (frame) {
            window.gsap.fromTo(
              frame,
              { opacity: 0, y: 35, scale: 0.96 },
              { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }
            );
          }
          if (hotspots.length) {
            window.gsap.fromTo(
              hotspots,
              { opacity: 0, scale: 0.7, y: 15 },
              { opacity: 1, scale: 1, y: 0, duration: 0.55, stagger: 0.12, delay: 0.3, ease: 'back.out(1.8)' }
            );
          }
        }
      });
    }

    // 3D Mouse Parallax Layering (Depth: Frame 0.2, Screenshot 0.5, Hotspots 1.0)
    if (typeof window.gsap !== 'undefined' && !prefersReduced) {
      let rect = showcase.getBoundingClientRect();
      const updateRect = () => {
        rect = showcase.getBoundingClientRect();
      };

      window.addEventListener('resize', updateRect, { passive: true });
      window.addEventListener('scroll', updateRect, { passive: true });

      showcase.addEventListener('mousemove', (e) => {
        if (!isDesktop()) return;

        const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        // Depth 0.2: Device Frame tilt & gentle shift
        if (frame) {
          window.gsap.to(frame, {
            rotateY: normX * 4,
            rotateX: -normY * 4,
            x: normX * 8,
            y: normY * 6,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        }

        // Depth 0.5: Internal Screenshot layer
        if (screenshot) {
          window.gsap.to(screenshot, {
            x: normX * 14,
            y: normY * 10,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        }

        // Depth 1.0: Floating Hotspots
        hotspots.forEach((spot, idx) => {
          const depthMultiplier = 20 + (idx % 3) * 6;
          window.gsap.to(spot, {
            x: normX * depthMultiplier,
            y: normY * depthMultiplier,
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });
      });

      showcase.addEventListener('mouseleave', () => {
        if (!isDesktop()) return;

        const targets = [frame, screenshot, ...hotspots].filter(Boolean);
        window.gsap.to(targets, {
          x: 0,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.65,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      });
    }

    // Touch & Tap Support for Hotspots
    hotspots.forEach((spot) => {
      const pinBtn = spot.querySelector('.hotspot-pin');
      if (pinBtn) {
        pinBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isCurrentlyActive = spot.classList.contains('is-active');

          hotspots.forEach((s) => {
            s.classList.remove('is-active');
            const p = s.querySelector('.hotspot-pin');
            if (p) p.setAttribute('aria-expanded', 'false');
          });

          if (!isCurrentlyActive) {
            spot.classList.add('is-active');
            pinBtn.setAttribute('aria-expanded', 'true');
          }
        });
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ui-hotspot')) {
        hotspots.forEach((s) => {
          s.classList.remove('is-active');
          const p = s.querySelector('.hotspot-pin');
          if (p) p.setAttribute('aria-expanded', 'false');
        });
      }
    });

    // Showcase Screenshot Switcher Nav
    navBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) return;

        navBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const newSrc = btn.getAttribute('data-screen-src');
        const newAddress = btn.getAttribute('data-address');
        if (addressText && newAddress) {
          addressText.textContent = newAddress;
        }

        if (screenshot && newSrc) {
          if (typeof window.gsap !== 'undefined') {
            window.gsap.to(screenshot, {
              opacity: 0.25,
              duration: 0.16,
              ease: 'power1.in',
              onComplete: () => {
                screenshot.src = newSrc;
                window.gsap.to(screenshot, {
                  opacity: 1,
                  duration: 0.28,
                  ease: 'power1.out'
                });
              }
            });
          } else {
            screenshot.src = newSrc;
          }
        }
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolioShowcaseParallax);
  } else {
    initPortfolioShowcaseParallax();
  }
})();

/* ========================================================================= */

/* ========================================================================= */
/* === SERVICES SECTION INTERACTIVE CONFIGURATOR & KINETIC GSAP ENGINE === */
/* ========================================================================= */
(() => {
  const initInteractiveServicesConfigurator = () => {
    const servicesSection = document.getElementById('services');
    if (!servicesSection) return;

    // -------------------------------------------------------------
    // 1. Kinetic SERVICES Entrance Animation (Deconstruct & Assemble)
    // -------------------------------------------------------------
    const kineticWord = servicesSection.querySelector('#services-kinetic-word');
    const chars = servicesSection.querySelectorAll('.kinetic-char');

    if (kineticWord && chars.length) {
      const kineticTrigger = servicesSection.querySelector('.services-kinetic-hero') || kineticWord;
      const isMobile = () => window.innerWidth < 768;
      const rand = (min, max) =>
        typeof gsap !== 'undefined' && gsap.utils
          ? gsap.utils.random(min, max)
          : min + Math.random() * (max - min);

      // Desktop keeps the authored data-dx / data-dy / data-rot offsets.
      // Mobile uses a tight random range so letters can never leave the screen.
      const getScatter = (char) => {
        if (isMobile()) {
          return { x: rand(-35, 35), y: rand(-25, 25), rotation: rand(-20, 20) };
        }
        return {
          x: parseFloat(char.getAttribute('data-dx')) || 0,
          y: parseFloat(char.getAttribute('data-dy')) || 0,
          rotation: parseFloat(char.getAttribute('data-rot')) || 0
        };
      };

      let assembled = false;
      let lastPointerType = 'mouse';
      let wasMobile = isMobile();

      const scatterChars = (immediate) => {
        if (typeof gsap === 'undefined') return;
        assembled = false;
        chars.forEach((char, idx) => {
          const t = getScatter(char);
          const vars = { x: t.x, y: t.y, rotation: t.rotation, scale: 0.95, opacity: 0.85 };
          if (immediate) {
            gsap.set(char, vars);
          } else {
            gsap.to(char, Object.assign(vars, {
              duration: 0.65,
              delay: idx * 0.02,
              ease: 'power2.out',
              overwrite: true
            }));
          }
        });
      };

      const assembleChars = () => {
        if (typeof gsap === 'undefined') return;
        assembled = true;
        gsap.to(chars, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1.05,
          opacity: 1,
          duration: 0.55,
          ease: 'back.out(1.8)',
          stagger: 0.025,
          overwrite: true
        });
      };

      // Initial scattered state
      scatterChars(true);

      // Mouse: hover assembles / leaves scatters (unchanged desktop behavior)
      kineticWord.addEventListener('pointerdown', (e) => { lastPointerType = e.pointerType || 'mouse'; });
      kineticWord.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') assembleChars();
      });
      kineticWord.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') scatterChars(false);
      });

      // Touch / pen: tap toggles assembled <-> scattered
      kineticTrigger.addEventListener('click', () => {
        if (lastPointerType === 'mouse') return;
        if (assembled) scatterChars(false);
        else assembleChars();
      });

      // Re-roll the scatter range when crossing the mobile breakpoint
      let kineticResizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(kineticResizeTimer);
        kineticResizeTimer = setTimeout(() => {
          const nowMobile = isMobile();
          if (nowMobile !== wasMobile) {
            wasMobile = nowMobile;
            if (!assembled) scatterChars(false);
          }
        }, 150);
      }, { passive: true });
    }

    // -------------------------------------------------------------

    // -------------------------------------------------------------
    // 3. Portfolio Configurator ($10 Base + Add-on Toggles)
    // -------------------------------------------------------------
    const stagePortfolio = servicesSection.querySelector('#stage-portfolio');
    const addonGsapToggle = servicesSection.querySelector('#addon-gsap-toggle');
    const addonDeployToggle = servicesSection.querySelector('#addon-deploy-toggle');

    // Visual Elements inside authentic Fatma replica
    const previewBox = servicesSection.querySelector('#mini-fatma-viewport');
    const fatmaArchStage = servicesSection.querySelector('#fatma-arch-stage');
    const fatmaTitleFirst = servicesSection.querySelector('.fatma-title-first');
    const fatmaTitleLast = servicesSection.querySelector('.fatma-title-last');
    const fatmaEyebrow = servicesSection.querySelector('.fatma-replica-eyebrow');
    const fatmaArchOuter = servicesSection.querySelector('#fatma-arch-outer');
    const fCard1 = servicesSection.querySelector('#f-card-1');
    const fCard2 = servicesSection.querySelector('#f-card-2');
    const fCard3 = servicesSection.querySelector('#f-card-3');
    const fatmaActions = servicesSection.querySelectorAll('.fatma-actions-row a');

    // Dynamic Box Measurement Engine
    let measuredBoxScale = 1;
    const fitFatmaPreviewToBox = () => {
      if (!previewBox) return { width: 620, height: 490, scale: 1, isCompact: 0 };
      const rect = previewBox.getBoundingClientRect();
      const boxW = rect.width > 0 ? rect.width : Math.min(620, Math.max(300, window.innerWidth - 34));
      const boxH = rect.height;
      const scale = Math.min(1, +(boxW / 620).toFixed(3));
      const isCompact = boxW < 480 ? 1 : 0;
      measuredBoxScale = scale;

      previewBox.style.setProperty('--box-w', `${Math.round(boxW)}px`);
      previewBox.style.setProperty('--box-scale', `${scale}`);
      previewBox.style.setProperty('--is-compact', `${isCompact}`);
      if (stagePortfolio) {
        stagePortfolio.style.setProperty('--box-w', `${Math.round(boxW)}px`);
        stagePortfolio.style.setProperty('--box-scale', `${scale}`);
        stagePortfolio.style.setProperty('--is-compact', `${isCompact}`);
      }
      return { width: boxW, height: boxH, scale, isCompact };
    };

    window.fitFatmaPreviewToBox = fitFatmaPreviewToBox;
    fitFatmaPreviewToBox();

    if (typeof ResizeObserver !== 'undefined' && previewBox) {
      const boxObserver = new ResizeObserver(() => {
        fitFatmaPreviewToBox();
      });
      boxObserver.observe(previewBox);
    }
    window.addEventListener('resize', fitFatmaPreviewToBox, { passive: true });

    const miniBrowserUrl = servicesSection.querySelector('#mini-browser-url');
    const miniBadgeText = servicesSection.querySelector('#mini-badge-text');
    const miniBrowserBadge = servicesSection.querySelector('#mini-browser-badge');
    const miniPulseDot = servicesSection.querySelector('#mini-pulse-dot');
    const deployProgressBar = servicesSection.querySelector('#deploy-progress-bar');

    let gsapActiveTweens = [];



    // On phones the stage sits above the configurator; bring it into view so the
    // client immediately sees the live animation / deployment effect.
    const revealPreviewOnMobile = () => {
      if (window.innerWidth >= 900) return;
      const stage = servicesSection.querySelector('#stage-portfolio');
      if (stage && typeof stage.scrollIntoView === 'function') {
        stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };

    const stopGsapMotion = () => {
      if (typeof gsap !== 'undefined') {
        const targets = [fCard1, fCard2, fCard3, fatmaArchOuter, fatmaTitleFirst, fatmaTitleLast, fatmaEyebrow, ...Array.from(fatmaActions)].filter(Boolean);
        targets.forEach(el => gsap.killTweensOf(el));
        gsap.set(targets, { clearProps: 'all' });
      }
      gsapActiveTweens = [];

      // Update badge state
      if (addonDeployToggle && addonDeployToggle.checked) {
        if (miniBadgeText) miniBadgeText.textContent = '● Live on GitHub';
        if (miniBrowserBadge) {
          miniBrowserBadge.style.background = 'rgba(39, 201, 63, 0.18)';
          miniBrowserBadge.style.borderColor = '#27c93f';
          miniBrowserBadge.style.color = '#4ade80';
        }
        if (miniPulseDot) miniPulseDot.classList.remove('static-dot');
      } else {
        if (miniBadgeText) miniBadgeText.textContent = '● Static HTML';
        if (miniBrowserBadge) {
          miniBrowserBadge.style.background = '';
          miniBrowserBadge.style.borderColor = '';
          miniBrowserBadge.style.color = '';
        }
        if (miniPulseDot) miniPulseDot.classList.add('static-dot');
      }
    };

    const startGsapMotion = () => {
      if (typeof gsap === 'undefined') return;
      stopGsapMotion(); // Ensure clean slate
      const metrics = fitFatmaPreviewToBox();
      const isMobileView = window.innerWidth <= 768 || metrics.isCompact === 1;
      const bob = Math.max(0.38, Math.min(1, metrics.scale)); // strictly scaled to measured box

      // Badge indicator: Glowing green ⚡ GSAP Motion Active
      if (miniBadgeText) miniBadgeText.textContent = window.innerWidth <= 480 ? '⚡ GSAP Motion' : '⚡ GSAP Motion Active';
      if (miniBrowserBadge) {
        miniBrowserBadge.style.background = 'rgba(39, 201, 63, 0.22)';
        miniBrowserBadge.style.borderColor = '#27c93f';
        miniBrowserBadge.style.color = '#4ade80';
      }
      if (miniPulseDot) miniPulseDot.classList.remove('static-dot');

      // 1. Staggered 3D reveal on title words & actions
      const textEls = [fatmaEyebrow, fatmaTitleFirst, fatmaTitleLast, ...Array.from(fatmaActions)].filter(Boolean);
      gsap.fromTo(textEls, 
        { y: isMobileView ? 8 : 14, opacity: 0.65, rotationX: 12 }, 
        { y: 0, opacity: 1, rotationX: 0, stagger: 0.08, duration: 0.6, ease: 'power2.out' }
      );

      // 2. Levitation bobbing for 3 floating cards (different speeds & y offsets)
      if (fCard1) {
        gsapActiveTweens.push(
          gsap.to(fCard1, {
            y: -11 * bob,
            rotationZ: 2,
            duration: 2.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }

      if (fCard2) {
        gsapActiveTweens.push(
          gsap.to(fCard2, {
            y: 12 * bob,
            rotationZ: -2.5,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }

      if (fCard3) {
        gsapActiveTweens.push(
          gsap.to(fCard3, {
            y: -9 * bob,
            rotationZ: 1.5,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }

      // 3. Arched portrait frame glowing and gentle breathing
      if (fatmaArchOuter) {
        gsapActiveTweens.push(
          gsap.to(fatmaArchOuter, {
            scale: isMobileView ? 1.02 : 1.025,
            boxShadow: '0 20px 45px rgba(197, 160, 89, 0.45), 0 0 25px rgba(197, 160, 89, 0.35)',
            duration: 2.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          })
        );
      }
    };

    if (addonGsapToggle) {
      addonGsapToggle.addEventListener('change', () => {

        revealPreviewOnMobile();
        if (addonGsapToggle.checked) {
          startGsapMotion();
        } else {
          stopGsapMotion();
        }
      });
    }

    if (addonDeployToggle) {
      addonDeployToggle.addEventListener('change', () => {

        revealPreviewOnMobile();

        if (addonDeployToggle.checked) {
          // Animated Deploy Bar
          if (deployProgressBar) {
            deployProgressBar.style.width = '0%';
            if (typeof gsap !== 'undefined') {
              gsap.to(deployProgressBar, {
                width: '100%',
                duration: 0.85,
                ease: 'power2.inOut',
                onComplete: () => {
                  if (miniBrowserUrl) {
                    miniBrowserUrl.textContent = 'https://momr09989-code.github.io/fatma-portfolio/';
                    miniBrowserUrl.style.color = '#8EB69B';
                  }
                  if (!addonGsapToggle || !addonGsapToggle.checked) {
                    if (miniBadgeText) miniBadgeText.textContent = '● Live on GitHub';
                    if (miniBrowserBadge) {
                      miniBrowserBadge.style.background = 'rgba(39, 201, 63, 0.18)';
                      miniBrowserBadge.style.borderColor = '#27c93f';
                      miniBrowserBadge.style.color = '#4ade80';
                    }
                    if (miniPulseDot) miniPulseDot.classList.remove('static-dot');
                  }
                }
              });
            }
          }
        } else {
          // Revert to Preview
          if (deployProgressBar) deployProgressBar.style.width = '0%';
          if (miniBrowserUrl) {
            miniBrowserUrl.textContent = 'fatma-portfolio / preview';
            miniBrowserUrl.style.color = '';
          }
          if (!addonGsapToggle || !addonGsapToggle.checked) {
            if (miniBadgeText) miniBadgeText.textContent = '● Static HTML';
            if (miniBrowserBadge) {
              miniBrowserBadge.style.background = '';
              miniBrowserBadge.style.borderColor = '';
              miniBrowserBadge.style.color = '';
            }
            if (miniPulseDot) miniPulseDot.classList.add('static-dot');
          }
        }
      });
    }

  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInteractiveServicesConfigurator);
  } else {
    initInteractiveServicesConfigurator();
  }
})();
