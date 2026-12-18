// Salma Ahmed Muse Portfolio interactions
document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();

  // Theme toggle
  const html = document.documentElement;
  function updateThemeIcons() {
    const iconClass = html.classList.contains('dark') ? 'fas fa-sun' : 'fas fa-moon';
    if ($('theme-icon')) $('theme-icon').className = iconClass;
    if ($('theme-icon-mobile')) $('theme-icon-mobile').className = iconClass;
  }
  function toggleTheme() { html.classList.toggle('dark'); updateThemeIcons(); }
  $('theme-toggle')?.addEventListener('click', toggleTheme);
  $('theme-toggle-mobile')?.addEventListener('click', toggleTheme);
  updateThemeIcons();

  // Mobile menu
  $('mobile-menu-btn')?.addEventListener('click', () => $('mobile-menu').classList.toggle('hidden'));
  document.querySelectorAll('.mobile-nav-link').forEach(link => link.addEventListener('click', () => $('mobile-menu').classList.add('hidden')));

  // Toast notification
  let toastTimer;
  function showToast(message) {
    const toast = $('toast');
    $('toast-message').textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-20', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-20', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 3500);
  }

  // Filter projects
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      card.style.display = filter === 'all' || card.dataset.category === filter ? '' : 'none';
    });
  }));

  // CV modal
  const cvModal = $('cv-modal');
  function openCvModal() {
    cvModal.classList.remove('hidden');
    requestAnimationFrame(() => cvModal.classList.remove('opacity-0'));
  }
  function closeCvModal() {
    cvModal.classList.add('opacity-0');
    setTimeout(() => cvModal.classList.add('hidden'), 300);
  }
  $('view-cv-btn')?.addEventListener('click', openCvModal);
  $('close-cv-btn')?.addEventListener('click', closeCvModal);
  $('close-cv-bottom-btn')?.addEventListener('click', closeCvModal);
  cvModal?.addEventListener('click', e => { if (e.target === cvModal) closeCvModal(); });

  // Customizer drawer
  const editorModal = $('editor-modal');
  function openEditor() {
    editorModal.classList.remove('hidden');
    requestAnimationFrame(() => editorModal.classList.remove('opacity-0'));
  }
  function closeEditor() {
    editorModal.classList.add('opacity-0');
    setTimeout(() => editorModal.classList.add('hidden'), 300);
  }
  $('open-editor-btn')?.addEventListener('click', openEditor);
  $('close-editor-btn')?.addEventListener('click', closeEditor);

  $('apply-changes-btn')?.addEventListener('click', () => {
    const name = $('input-name').value.trim();
    const title = $('input-title').value.trim();
    const bio = $('input-hero-bio').value.trim();
    const email = $('input-email').value.trim();
    const phone = $('input-phone').value.trim();
    const location = $('input-location').value.trim();
    const github = $('input-github').value.trim().replace(/^@/, '');
    const avatar = $('input-avatar').value.trim();

    if (name) {
      $('display-name').textContent = name;
      $('footer-name').textContent = name;
      $('cv-modal-name').textContent = name;
      $('nav-logo-name').textContent = name;
    }
    if (title) {
      document.querySelectorAll('.display-title-text').forEach(el => el.textContent = title);
      $('cv-modal-title').textContent = title;
    }
    if (bio) $('display-hero-bio').textContent = bio;
    if (email) {
      $('display-email').textContent = email;
      $('display-email-mailto').href = `mailto:${email}`;
    }
    if (phone) $('display-phone').textContent = phone;
    if (location) $('display-location').textContent = location;
    if (github) {
      $('display-github-handle').textContent = github;
      $('display-github-link').href = `https://github.com/${github}`;
      $('display-github-btn').href = `https://github.com/${github}`;
    }
    if (avatar) $('display-avatar-img').src = avatar;
    $('cv-modal-contact').textContent = `${location || 'Somaliland'} | ${email} | ${phone}`;
    showToast('Macluumaadkaaga si guul leh ayaa loo cusboonaysiiyay!');
    closeEditor();
  });

  // Contact form: opens the visitor's email app. A backend is needed for direct server delivery.
  $('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('contact-name').value.trim();
    const email = $('contact-email').value.trim();
    const subject = $('contact-subject').value.trim() || 'Portfolio contact message';
    const message = $('contact-message').value.trim();
    const ownerEmail = $('input-email')?.value.trim() || 'salma.ahmed.muse9900@gmail.com';
    const body = `From: ${name}\nReply email: ${email}\n\n${message}`;
    window.location.href = `mailto:${encodeURIComponent(ownerEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast(`Mahadsanid ${name}! App-ka email-ka ayaa la furayaa si fariinta loo diro.`);
  });
});
