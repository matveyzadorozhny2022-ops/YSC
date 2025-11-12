document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  const modalList = document.getElementById('modal-list');
  const cardChannels = document.getElementById('card-channels');
  const cardBots = document.getElementById('card-bots');
  const siteTitle = document.getElementById('site-title');

  // Подсветка заголовка
  siteTitle.addEventListener('click', () => {
    siteTitle.classList.add('active');
    setTimeout(() => siteTitle.classList.remove('active'), 1500);
  });

  // Модалка
  cardChannels.addEventListener('click', () => openModalFor('channels'));
  cardBots.addEventListener('click', () => openModalFor('bots'));

  function openModalFor(type) {
    modalList.innerHTML = '';
    const items = type === 'channels'
      ? [
        {text: 'Гороскоп — @yourgoros', href: 'https://t.me/yourgoros'},
        {text: 'Судьба— @masagefor', href: 'https://t.me/masagefor'},
        {text: 'Канал 3 — @channel_3', href: 'https://t.me/channel_3'}
      ]
      : [
        {text: 'Frestarsiky — @Freestarsiky_bot', href: 'https://t.me/Freestarsiky_bot'},
        {text: 'reffstars — @reffstarss_bot', href: 'https://t.me/reffstarss_bot'}
      ];
    items.forEach(it => {
      const a = document.createElement('a');
      a.className = 'modal-item';
      a.textContent = it.text;
      a.setAttribute('data-href', it.href);
      modalList.appendChild(a);
      a.addEventListener('click', () => {
        a.classList.add('active');
        setTimeout(() => a.classList.remove('active'), 800);
        window.location.href = it.href;
      });
    });
    modal.setAttribute('aria-hidden', 'false');
  }

  modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden', 'true'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.setAttribute('aria-hidden', 'true'); });

  // Анимация кнопок
  const btnWrite = document.getElementById('btn-write');
  const btnReviews = document.getElementById('btn-reviews');
  [btnWrite, btnReviews].forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      btn.classList.add('active');
      setTimeout(() => btn.classList.remove('active'), 800);
      const href = btn.getAttribute('data-href');
      setTimeout(() => { if (href) window.location.href = href; }, 900);
    });
  });
});