if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const scrollToPageTop = () => window.scrollTo(0, 0);
scrollToPageTop();
window.addEventListener('pageshow', () => requestAnimationFrame(scrollToPageTop));

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const header = document.querySelector('.site-header');

// A single navigation shell across every static route.
document.body.classList.add('v5-home');
if (header && nav) {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const activePage = currentPage === 'approach.html' ? 'about.html' : currentPage;
  const navItem = (href, label) => `<a${href === activePage ? ' class="active" aria-current="page"' : ''} href="${href}">${label}</a>`;
  header.classList.add('v5-header');
  header.querySelector('.wordmark')?.replaceWith(Object.assign(document.createElement('a'), { className: 'brand-logo', href: 'index.html', innerHTML: '<img class="brand-logo-mark" src="assets/neo-systems-logo.svg" width="56" height="56" alt=""><span class="brand-logo-copy"><b>NSIPL</b><small>Neo Systems &amp; Infrastructure Pvt. Ltd.</small></span>' }));
  nav.innerHTML = `${navItem('index.html', 'Home')}${navItem('services.html', 'Solutions')}${navItem('neotimex.html', 'NeoTimex')}${navItem('digital-launch.html', 'Digital Launch')}${navItem('about.html', 'About')}${navItem('contact.html', 'Contact')}<a class="nav-cta" href="contact.html">Get in Touch <span aria-hidden="true">→</span></a>`;
}

const updateHeaderElevation = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
updateHeaderElevation();
window.addEventListener('scroll', updateHeaderElevation, { passive: true });

toggle.type = 'button';
toggle.setAttribute('aria-label', 'Open menu');
toggle.innerHTML = '<span></span><span></span><span></span>';

const homeLink = nav.querySelector('a[href="#top"], a[href="index.html"]');
if (homeLink && !nav.querySelector('a[href="about.html"]')) {
  const aboutLink = document.createElement('a');
  aboutLink.href = 'about.html';
  aboutLink.textContent = 'About Us';
  homeLink.after(aboutLink);
}

if (!nav.querySelector('a[href="digital-launch.html"]')) {
  const digitalLaunchLink = document.createElement('a');
  digitalLaunchLink.href = 'digital-launch.html';
  digitalLaunchLink.textContent = 'Digital Launch';
  const servicesLink = nav.querySelector('a[href="services.html"]');
  if (servicesLink) servicesLink.after(digitalLaunchLink);
}

if (!nav.querySelector('.mobile-call-link')) {
  const mobileCallLink = document.createElement('a');
  mobileCallLink.className = 'mobile-call-link';
  mobileCallLink.href = 'tel:+917499711255';
  mobileCallLink.innerHTML = '<span>Call Neo Systems</span>+91 7499711255';
  nav.appendChild(mobileCallLink);
}

if (!nav.querySelector('.mobile-whatsapp-link')) {
  const mobileWhatsAppLink = document.createElement('a');
  mobileWhatsAppLink.className = 'mobile-whatsapp-link';
  mobileWhatsAppLink.href = 'https://wa.me/917499711255?text=Hello%20Neo%20Systems%2C%20I%20would%20like%20to%20discuss%20a%20requirement.';
  mobileWhatsAppLink.target = '_blank';
  mobileWhatsAppLink.rel = 'noopener noreferrer';
  mobileWhatsAppLink.innerHTML = '<span class="whatsapp-symbol" aria-hidden="true">☎</span><span class="mobile-whatsapp-copy"><span>WhatsApp Neo Systems</span>+91 7499711255</span>';
  nav.appendChild(mobileWhatsAppLink);
}

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.classList.toggle('is-open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
}));

const serviceDetails = {
  neotimex: {
    title: 'NeoTimex',
    intro: 'A practical starting point for organisations reviewing how attendance information is captured, reviewed and reported.',
    focus: 'Begin with the current attendance workflow, the information managers need and the operational questions that matter most.',
    approach: 'NSIPL can help frame the discussion around rollout considerations, working practices and a verified product scope before a proposal or pilot is defined.'
  },
  cctv: {
    title: 'CCTV & IP Camera Surveillance',
    intro: 'Clear site visibility starts with a coverage plan built around the way a location actually operates.',
    focus: 'Review entry and exit points, critical work areas, perimeter priorities, lighting conditions and the level of oversight required.',
    approach: 'NSIPL supports requirement definition, system planning, deployment coordination and a practical handover approach for surveillance projects.'
  },
  'access-control': {
    title: 'Access Control Systems',
    intro: 'Controlled entry should support both security requirements and the day-to-day movement of people through a site.',
    focus: 'Clarify which areas need controlled access, how user permissions should be managed and what a usable handover requires.',
    approach: 'NSIPL can help structure the scope for access-control planning, setup and operational readiness.'
  },
  'video-door-phone': {
    title: 'Video Door Phones',
    intro: 'Visitor communication and entry control work best when they reflect the layout and routines of the premises.',
    focus: 'Consider visitor verification, internal communication points, entrance conditions and the experience required for staff and guests.',
    approach: 'NSIPL provides guidance for defining a video door-phone requirement that fits the operating environment.'
  },
  'computer-hardware': {
    title: 'Computer Hardware',
    intro: 'Reliable workplace technology begins with a clear understanding of the work each device needs to support.',
    focus: 'Discuss the operational use case, user needs, compatibility considerations and the support expectations around the hardware foundation.',
    approach: 'NSIPL can help clients assess suitable options and establish a practical procurement and support conversation.'
  },
  networking: {
    title: 'Networking & Infrastructure',
    intro: 'Dependable security systems and workplace technology rely on a network planned for the environment it serves.',
    focus: 'Review connectivity requirements, equipment locations, cabling routes, future expansion needs and the systems that depend on the network.',
    approach: 'NSIPL helps bring structure to network-infrastructure planning and deployment discussions before project scope is finalised.'
  }
};

const serviceCards = document.querySelectorAll('[data-service]');
if (serviceCards.length) {
  const serviceDialog = document.createElement('dialog');
  serviceDialog.className = 'service-dialog';
  serviceDialog.setAttribute('aria-labelledby', 'service-dialog-title');
  document.body.appendChild(serviceDialog);

  const showServiceDetail = (serviceKey) => {
    const detail = serviceDetails[serviceKey];
    if (!detail) return;
    serviceDialog.innerHTML = `<button class="service-dialog-close" type="button" aria-label="Close service details">×</button><p class="section-kicker">Service overview</p><h2 id="service-dialog-title">${detail.title}</h2><p class="service-dialog-intro">${detail.intro}</p><div class="service-dialog-points"><section><h3>What to consider</h3><p>${detail.focus}</p></section><section><h3>How NSIPL can help</h3><p>${detail.approach}</p></section></div><a class="button button-primary" href="contact.html?type=request-quote">Request a Quote</a>`;
    serviceDialog.showModal();
    serviceDialog.querySelector('.service-dialog-close').focus();
  };

  serviceCards.forEach((card) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', `Open details for ${card.querySelector('h3')?.textContent || 'this service'}`);
    card.addEventListener('click', () => showServiceDetail(card.dataset.service));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showServiceDetail(card.dataset.service); }
    });
  });

  serviceDialog.addEventListener('click', (event) => {
    if (event.target === serviceDialog || event.target.closest('.service-dialog-close')) serviceDialog.close();
  });
}

if (window.location.pathname.endsWith('/digital-launch.html')) {
  document.body.classList.add('digital-launch-page');
  const digitalHero = document.querySelector('.page-hero');
  if (digitalHero) {
    const digitalHeading = digitalHero.querySelector('h1');
    if (digitalHeading) digitalHeading.innerHTML = 'Your business deserves<br>a <em>better website.</em>';
    digitalHero.insertAdjacentHTML('afterend', `<section class="digital-3d-panel section" aria-labelledby="digital-3d-title"><div><p class="section-kicker">Digital experience</p><h2 id="digital-3d-title">One clear experience, designed for every screen.</h2><p>Responsive delivery keeps the business message consistent across desktop, tablet and mobile—while the content, interface and final scope remain tailored to the client.</p></div><picture><source type="image/webp" srcset="assets/visuals/digital-launch-3d-800.webp 800w, assets/visuals/digital-launch-3d-1360.webp 1360w" sizes="(max-width: 760px) 100vw, 48vw"><img src="assets/approach-plan.jpg" width="1360" height="765" loading="lazy" decoding="async" alt="Three-dimensional visual of a responsive website across desktop, tablet and mobile devices."></picture></section>`);
  }
  const pricingSection = document.querySelector('.page-content .feature-list')?.closest('.page-content');
  const packages = pricingSection?.querySelector('.feature-list');
  if (packages) {
    packages.classList.add('launch-pricing');
    const pageCounts = ['Up to 5 Pages', 'Up to 8 Pages', 'Up to 12 Pages'];
    packages.querySelectorAll('article').forEach((card, index) => {
      card.classList.add('launch-package');
      if (index === 1) card.classList.add('is-popular');
      card.insertAdjacentHTML('beforeend', `<p class="package-page-count">${pageCounts[index] || ''}</p>`);
      if (index === 1) card.insertAdjacentHTML('afterbegin', '<span class="popular-label">Most Popular</span>');
    });
    pricingSection.insertAdjacentHTML('beforeend', `<div class="launch-benefits" aria-label="Digital Launch benefits"><span>Professional &amp; Brand-Aligned Design</span><span>Responsive on All Devices</span><span>Secure Cloud Deployment</span><span>Scalable for Business Growth</span></div><div class="launch-inclusions"><span>Websites</span><span>Enquiry Forms</span><span>SEO</span><span>Business Email Setup</span><span>Ongoing Support</span></div><a class="launch-consultation" href="contact.html?type=website-consultation">Book Your Free Website Consultation <span aria-hidden="true">→</span></a>`);
  }
}

// Approved V5 homepage composition. Kept here to preserve the shared static-site architecture.
if (window.location.pathname === '/' || window.location.pathname.endsWith('/index.html')) {
  document.body.classList.add('v5-home');
  const homeHeader = document.querySelector('.site-header');
  if (homeHeader) {
    homeHeader.classList.add('v5-header');
    homeHeader.querySelector('.wordmark')?.replaceWith(Object.assign(document.createElement('a'), { className: 'brand-logo', href: 'index.html', innerHTML: '<img class="brand-logo-mark" src="assets/neo-systems-logo.svg" width="56" height="56" alt=""><span class="brand-logo-copy"><b>NSIPL</b><small>Neo Systems &amp; Infrastructure Pvt. Ltd.</small></span>' }));
    nav.innerHTML = '<a class="active" aria-current="page" href="index.html">Home</a><a href="services.html">Solutions</a><a href="neotimex.html">NeoTimex</a><a href="digital-launch.html">Digital Launch</a><a href="about.html">About</a><a href="contact.html">Contact</a><a class="nav-cta" href="contact.html">Get in Touch <span aria-hidden="true">→</span></a><a class="mobile-call-link" href="tel:+917499711255"><span>Call Neo Systems</span>+91 74997 11255</a><a class="mobile-whatsapp-link" href="https://wa.me/917499711255" target="_blank" rel="noopener noreferrer"><span class="whatsapp-symbol" aria-hidden="true">☎</span><span class="mobile-whatsapp-copy"><span>WhatsApp Neo Systems</span>+91 74997 11255</span></a>';
  }
  const main = document.querySelector('main');
  if (main) main.innerHTML = `
    <section class="v5-hero" id="top" aria-labelledby="hero-title"><picture class="v5-hero-image"><source srcset="assets/photography/800/enterprise-security-it.jpg 800w, assets/photography/enterprise-security-it.jpg 1536w" sizes="100vw"><img src="assets/photography/enterprise-security-it.jpg" width="1536" height="864" fetchpriority="high" decoding="async" alt="Illustrative enterprise data-centre corridor with server infrastructure and a security camera."></picture><div class="v5-shell hero-content"><h1 id="hero-title">Technology That<br>Protects, Connects &amp;<br><em>Powers Your Business.</em></h1><p>End-to-end solutions in security and surveillance, IT infrastructure, workforce solutions, and digital services to help businesses operate more securely, efficiently, and digitally.</p><div class="hero-actions"><a class="button button-primary" href="services.html">Explore Our Solutions <span aria-hidden="true">→</span></a><a class="button button-outline" href="contact.html?type=contact-us">Contact Us</a></div></div></section>
    <section class="v5-shell solutions-strip" aria-label="NSIPL solutions"><a class="solution-card" href="services.html#security"><svg class="solution-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 23h23l6 7v9H16L8 32zM36 16l7 4v13l-6-2zM17 19l5-7h13l3 11"/><circle cx="27" cy="28" r="5"/></svg><span><strong>Security &amp;<br>Surveillance</strong><small>CCTV, IP Cameras,<br>Access Control</small></span><b>→</b></a><a class="solution-card" href="services.html#infrastructure"><svg class="solution-icon" viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="7" width="28" height="10" rx="2"/><rect x="10" y="20" width="28" height="10" rx="2"/><rect x="10" y="33" width="28" height="8" rx="2"/><path d="M16 12h2m0 13h2m0 12h2"/></svg><span><strong>IT Infrastructure</strong><small>Networking, Systems<br>&amp; Technical Support</small></span><b>→</b></a><a class="solution-card" href="neotimex.html"><svg class="solution-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="17" cy="15" r="6"/><circle cx="31" cy="15" r="6"/><path d="M5 39c0-8 5-13 12-13s12 5 12 13M24 39c0-8 5-13 12-13s11 5 11 13"/></svg><span><strong>NeoTimex</strong><small>Employee Management<br>&amp; Payroll Solution</small></span><b>→</b></a><a class="solution-card" href="digital-launch.html"><svg class="solution-icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c6 6 6 28 0 34M24 7c-6 6-6 28 0 34"/></svg><span><strong>Digital Launch</strong><small>Website Development<br>&amp; SEO</small></span><b>→</b></a></section>
    <section class="v5-shell v5-benefits" aria-labelledby="why-title"><div class="benefits-copy"><h2 id="why-title">Why NSIPL</h2><p>Reliable technology solutions. Measurable business impact.</p></div><div class="benefit-grid"><article><span>♢</span><h3>Trusted &amp; Reliable</h3><p>Secure and dependable solutions.</p></article><article><span>⚙</span><h3>End-to-End Expertise</h3><p>From setup to support.</p></article><article><span>⌁</span><h3>Business-Centric</h3><p>Solutions for your growth.</p></article><article><span>↗</span><h3>Future-Ready</h3><p>Built for tomorrow.</p></article></div></section>
    <section class="v5-shell location-wrap"><div class="location-card"><div><span class="location-pin">●</span><h2>Our Service Locations</h2><p>NSIPL operates from Pune, Maharashtra, supporting confirmed onsite and remote requirements.</p><a class="coverage-button" href="contact.html">Check Coverage Areas <span aria-hidden="true">→</span></a></div><svg class="india-mark" viewBox="0 0 160 190" aria-label="India service location graphic"><path d="M59 8l18 14 7 21 24 10-2 19 16 15-15 17 7 21-22 15-8 24-19 12-8-19-20-8-8-25-18-8 7-18-8-20 14-14 1-23 18-12z"/></svg></div></section>
    <section class="v5-shell feature-panel neotimex-panel" aria-labelledby="neo-title"><div class="feature-copy"><p class="panel-label">Mobile-First Solution</p><h2 id="neo-title">Neo<span>Timex</span></h2><h3>Employee Management &amp; Payroll</h3><p>A mobile-first solution to simplify employee attendance, workforce management, leave tracking, and salary administration.</p><ul><li>Employee &amp; Attendance Management</li><li>Leave &amp; Shift Management</li><li>Salary &amp; Payroll Processing</li><li>Employee &amp; Admin Access</li></ul><a class="button button-primary" href="neotimex.html">Explore NeoTimex <span aria-hidden="true">→</span></a></div><div class="product-visual"><img src="assets/product-visuals/neotimex-composition.jpg" srcset="assets/product-visuals/800/neotimex-composition.jpg 800w, assets/product-visuals/neotimex-composition.jpg 1498w" sizes="(max-width: 760px) 100vw, 50vw" width="1498" height="983" loading="lazy" decoding="async" alt="Illustrative NeoTimex employee-management mobile and dashboard composition."></div></section>
    <section class="v5-shell feature-panel digital-panel" aria-labelledby="digital-title"><div class="feature-copy"><h2 id="digital-title">Digital Launch</h2><p>Professional, mobile-ready websites designed to help businesses establish a stronger digital presence.</p><ul><li>Modern &amp; Responsive Design</li><li>SEO Ready</li><li>Business Enquiry Integration</li><li>Affordable Website Packages</li></ul><a class="button button-primary" href="digital-launch.html">Explore Website Packages <span aria-hidden="true">→</span></a></div><div class="product-visual"><img src="assets/product-visuals/digital-launch-composition.jpg" srcset="assets/product-visuals/800/digital-launch-composition.jpg 800w, assets/product-visuals/digital-launch-composition.jpg 1536w" sizes="(max-width: 760px) 100vw, 50vw" width="1536" height="864" loading="lazy" decoding="async" alt="Illustrative responsive website composition across laptop, tablet, and phone."></div></section>`;
  const benefitSection = main.querySelector('.v5-benefits');
  const locationSection = main.querySelector('.location-wrap');
  if (benefitSection && locationSection) {
    benefitSection.classList.remove('v5-shell');
    locationSection.classList.remove('v5-shell');
    const layout = document.createElement('div');
    layout.className = 'v5-shell home-midgrid';
    benefitSection.before(layout);
    layout.append(benefitSection, locationSection);
  }
  const neoPanel = main.querySelector('.neotimex-panel');
  const digitalPanel = main.querySelector('.digital-panel');
  if (neoPanel && digitalPanel) {
    neoPanel.classList.remove('v5-shell');
    digitalPanel.classList.remove('v5-shell');
    const layout = document.createElement('div');
    layout.className = 'v5-shell home-product-grid';
    neoPanel.before(layout);
    layout.append(neoPanel, digitalPanel);
  }
}

const footer = document.querySelector('footer');
const footerLinks = [
  ['Contact Us', 'contact.html'],
  ['Security', 'legal.html#security'],
  ['Compliance', 'legal.html#compliance'],
  ['IPR Complaints', 'legal.html#ipr-complaints'],
  ['Anti-spam Policy', 'legal.html#anti-spam-policy'],
  ['Terms of Service', 'legal.html#terms-of-service'],
  ['Privacy Policy', 'legal.html#privacy-policy'],
  ['Refund Policy', 'legal.html#refund-policy'],
  ['Trademark Policy', 'legal.html#trademark-policy'],
  ['Cookie Policy', 'legal.html#cookie-policy'],
  ['GDPR Compliance', 'legal.html#gdpr-compliance'],
  ['Abuse Policy', 'legal.html#abuse-policy'],
];

if (footer) {
  const year = new Date().getFullYear();
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="footer-main">
      <div class="footer-brand">
        <a class="footer-wordmark" href="index.html" aria-label="Neo Systems home"><span class="wordmark-mark" aria-hidden="true"></span><span>NEO SYSTEMS</span></a>
        <p>Neo Systems supports organisations with professional CCTV and surveillance services, alongside the NeoTimex mobile time-attendance product direction.</p>
      </div>
      <div class="footer-explore">
        <p class="footer-label">Explore</p>
        <nav aria-label="Footer navigation"><a href="index.html">Home</a><a href="about.html">About Us</a><a href="services.html">Services</a><a href="neotimex.html">NeoTimex</a><a href="approach.html">Approach</a><a href="contact.html">Contact</a><a href="https://www.veonit.com/terms-and-conditions/" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a><a href="https://www.veonit.com/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a></nav>
      </div>
      <div class="footer-connect">
        <p class="footer-label">Connect</p>
        <p>Begin with your site, system needs or attendance workflow.</p>
        <a class="footer-contact" href="contact.html">Talk to Neo Systems <span aria-hidden="true">↗</span></a>
        <div class="footer-contact-details"><a href="tel:+917499711255"><span>Mobile</span>+91 7499711255</a><a href="mailto:info.neosystems@gmail.com"><span>Email</span>info.neosystems@gmail.com</a></div>
      </div>
    </div>
    <div class="footer-bottom"><span>© ${year} Neo Systems. All rights reserved.</span><div><a href="terms.html">Terms &amp; Conditions</a><a href="privacy.html">Privacy Policy</a></div></div>
    <a class="back-top" href="#" aria-label="Back to top">↑</a>`;
}

const contactMain = document.querySelector('main');
if (window.location.pathname.endsWith('/contact.html') && contactMain) {
  contactMain.innerHTML = `
    <section class="page-hero contact-page-hero">
      <div>
        <p class="section-kicker">Contact Neo Systems</p>
        <h1>Start with the requirement<br /><em>you need to solve.</em></h1>
        <p>Tell us whether you are exploring CCTV and surveillance support, procurement guidance or NeoTimex mobile time attendance.</p>
      </div>
      <img src="assets/photography/surveillance-office.jpg" srcset="assets/photography/800/surveillance-office.jpg 800w, assets/photography/surveillance-office.jpg 1536w" sizes="(max-width: 760px) 100vw, 50vw" width="1536" height="864" fetchpriority="high" alt="Illustrative office security environment for a services enquiry." />
    </section>
    <section class="contact-page section">
      <aside class="contact-methods">
        <p class="section-kicker">How we can help</p>
        <h2>Start the right conversation.</h2>
        <a href="services.html"><span>01</span><strong>CCTV & surveillance services</strong><b>↗</b></a>
        <a href="services.html#planning"><span>02</span><strong>Planning & procurement guidance</strong><b>↗</b></a>
        <a href="neotimex.html"><span>03</span><strong>NeoTimex product enquiries</strong><b>↗</b></a>
        <div class="contact-approval"><strong>Approved contact channels</strong><p><a href="tel:+917499711255">Call +91 74997 11255</a><br /><a href="mailto:info.neosystems@gmail.com">Email info.neosystems@gmail.com</a><br /><a href="https://wa.me/917499711255?text=Hello%20Neo%20Systems%2C%20I%20would%20like%20to%20discuss%20a%20requirement." target="_blank" rel="noopener noreferrer">WhatsApp click-to-chat ↗</a></p><p><strong>Visit us</strong><br />Avadhoot Complex, Office No 2, Sr No 32, Bharti VidyaPeeth, Ambegaon, Maharastra Pune-411046</p></div>
      </aside>
      <section class="inquiry-panel" aria-labelledby="inquiry-title">
        <p class="section-kicker">Inquiry details</p>
        <h2 id="inquiry-title">Tell us about your requirement.</h2>
        <p>Send a secure enquiry, or use an approved direct contact channel.</p>
        <form id="inquiry-form" action="/api/enquiry" method="post" novalidate>
          <label>Full name<input name="name" autocomplete="name" required minlength="2" maxlength="100" placeholder="Your name" /></label>
          <label>Work email<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@company.com" /></label>
          <label>Company<input name="company" autocomplete="organization" required minlength="2" maxlength="160" placeholder="Organisation name" /></label>
          <label>Phone<input name="phone" type="tel" autocomplete="tel" required minlength="7" maxlength="40" placeholder="Phone number" /></label>
          <label class="form-wide">Enquiry type<select name="intent" required><option value="contact-us">Contact Us</option><option value="request-quote">Request a Quote</option><option value="neotimex-demo">NeoTimex Demo Request</option><option value="website-consultation">Website Consultation</option></select></label>
          <label class="form-wide">How can we help?<textarea name="message" rows="5" required minlength="10" maxlength="3000" placeholder="Briefly describe your requirement"></textarea></label>
          <label class="form-wide enquiry-consent"><input name="consent" type="checkbox" required /> I agree that Neo Systems may use these details to respond to this enquiry.</label>
          <div class="enquiry-honeypot" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off" /></label></div>
          <div class="form-wide"><div id="turnstile-widget" aria-label="Spam protection"></div><button class="button button-primary" type="submit">Send secure enquiry</button><p class="form-status" role="status" aria-live="polite"></p></div>
        </form>
      </section>
    </section>
    <section class="contact-location section"><p class="section-kicker">Location & availability</p><h2>Contact details will be published with approval.</h2><p>Before launch, confirm the business address, coverage area, enquiry recipient and privacy process for submitted requests.</p></section>`;

  const inquiryForm = document.querySelector('#inquiry-form');
  const intent = new URLSearchParams(window.location.search).get('type');
  if (intent && inquiryForm?.elements.intent?.querySelector(`option[value="${intent}"]`)) inquiryForm.elements.intent.value = intent;
  const status = inquiryForm?.querySelector('.form-status');
  const submitButton = inquiryForm?.querySelector('button[type="submit"]');
  let turnstileToken = '';
  const setStatus = (message, state = 'error') => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = state;
  };
  const readJson = async (response) => {
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    try {
      return await response.json();
    } catch {
      return null;
    }
  };
  const loadTurnstile = (siteKey) => new Promise((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = reject;
    document.head.appendChild(script);
  });
  const configureEnquiry = async () => {
    if (!inquiryForm || !submitButton) return;
    submitButton.disabled = true;
    try {
      const response = await fetch('/api/enquiry', { headers: { Accept: 'application/json' }, cache: 'no-store' });
      const config = await readJson(response);
      if (!response.ok || !config?.ready || !config.turnstileSiteKey) throw new Error('Online enquiries are not configured. Please call, email, or use WhatsApp.');
      const turnstile = await loadTurnstile(config.turnstileSiteKey);
      turnstile.render('#turnstile-widget', { sitekey: config.turnstileSiteKey, callback: (token) => { turnstileToken = token; }, 'expired-callback': () => { turnstileToken = ''; } });
      submitButton.disabled = false;
      setStatus('Spam protection is ready. Your enquiry will be confirmed only after secure delivery.', 'ready');
    } catch (error) {
      setStatus(error.message || 'Online enquiries are currently unavailable. Please use phone, email, or WhatsApp.');
    }
  };
  configureEnquiry();
  inquiryForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!inquiryForm.checkValidity()) return inquiryForm.reportValidity();
    if (!turnstileToken) return setStatus('Complete the spam-protection check before sending your enquiry.');
    submitButton.disabled = true;
    setStatus('Securely sending your enquiry…', 'pending');
    const formData = new FormData(inquiryForm);
    const payload = Object.fromEntries(formData.entries());
    payload.consent = formData.get('consent') === 'on';
    payload.turnstileToken = turnstileToken;
    payload.source = window.location.pathname;
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      const result = await readJson(response);
      if (!response.ok || result?.accepted !== true) throw new Error(result?.error || 'Online enquiries are currently unavailable. Please call, email, or use WhatsApp.');
      inquiryForm.reset();
      turnstileToken = '';
      setStatus(`Your enquiry was securely received. Reference: ${result.reference}`, 'success');
    } catch (error) {
      setStatus(error.message || 'We could not deliver your enquiry. Please call, email, or use WhatsApp.');
    } finally {
      submitButton.disabled = false;
    }
  });
}

const visualPageSets = {
  'neotimex.html': [
    ['assets/neotimex-page-hero.png', 'Illustrative NeoTimex mobile attendance and employee-management composition.', 'Mobile-first workforce experience'],
    ['assets/visuals/network-3d-1360.webp', 'Connected workplace technology and systems infrastructure.', 'Connected workplace systems'],
  ],
  'digital-launch.html': [
    ['assets/visuals/digital-launch-3d-1360.webp', 'Responsive website experience across devices.', 'Designed for every screen'],
    ['assets/digital-launch/responsive-web-design-1360.webp', 'Professional website shown on desktop and mobile.', 'A polished digital presence'],
  ],
  'approach.html': [
    ['assets/visuals/security-3d-1360.webp', 'Security and surveillance planning visual.', 'Site-aware security planning'],
    ['assets/visuals/network-3d-1360.webp', 'Network infrastructure planning visual.', 'Infrastructure with context'],
  ],
  'contact.html': [
    ['assets/about-consultation.jpg', 'Professionals reviewing a technology plan.', 'A practical conversation'],
    ['assets/visuals/security-3d-1360.webp', 'CCTV and access-control technology visual.', 'Technology requirements, clarified'],
  ],
  'privacy.html': [
    ['assets/visuals/security-3d-1360.webp', 'Secure technology environment representing careful information handling.', 'Privacy begins with responsible handling'],
    ['assets/visuals/network-3d-1360.webp', 'Connected workplace infrastructure representing protected digital services.', 'Secure, connected systems'],
  ],
  'terms.html': [
    ['assets/about-consultation.jpg', 'Professionals reviewing a technology plan together.', 'Clear conversations, clear expectations'],
    ['assets/approach-plan.jpg', 'Technology planning workspace for a business requirement.', 'Agreements built around the requirement'],
  ],
};
const currentVisualSet = visualPageSets[window.location.pathname.split('/').pop()];
if (currentVisualSet && contactMain) {
  const visuals = currentVisualSet.map(([src, alt, caption]) => `<figure><img src="${src}" width="1360" height="765" loading="lazy" decoding="async" alt="${alt}"><figcaption>${caption}</figcaption></figure>`).join('');
  contactMain.insertAdjacentHTML('beforeend', `<section class="page-visual-strip section" aria-label="NSIPL in context">${visuals}</section>`);
}

if (footer) {
  footer.className = 'site-footer';
  footer.innerHTML = `<div class="footer-main v5-footer"><div class="footer-brand"><a class="footer-logo" href="index.html"><img class="footer-logo-mark" src="assets/neo-systems-logo.svg" width="56" height="56" alt=""><span><b>NSIPL</b><small>Neo Systems &amp; Infrastructure Pvt. Ltd.</small></span></a><p>Neo Systems &amp; Infrastructure Pvt. Ltd. delivers practical technology solutions for more secure, connected and digital businesses.</p></div><div class="footer-explore"><p class="footer-label">Quick Links</p><nav aria-label="Footer links"><a href="index.html">Home</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></nav></div><div class="footer-explore"><p class="footer-label">Our Solutions</p><nav aria-label="Footer solutions"><a href="services.html">Security &amp; Surveillance</a><a href="services.html">IT Infrastructure</a><a href="neotimex.html">NeoTimex</a><a href="digital-launch.html">Digital Launch</a></nav></div><div class="footer-connect"><p class="footer-label">Contact Us</p><a href="tel:+917499711255">+91 74997 11255</a><a href="mailto:info.neosystems@gmail.com">info.neosystems@gmail.com</a><p>Avadhoot Complex, Office No 2, Sr No 32, Bharti VidyaPeeth, Ambegaon, Maharastra Pune-411046</p><a class="footer-whatsapp" href="https://wa.me/917499711255" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">☎</span> WhatsApp</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Neo Systems &amp; Infrastructure Pvt. Ltd. All Rights Reserved.</span><div><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a></div></div>`;
}
