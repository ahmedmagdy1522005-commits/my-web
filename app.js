(() => {
  const config = window.INVITE_CONFIG;
  const screens = [...document.querySelectorAll('.screen')];
  const $ = (id) => document.getElementById(id);
  const state = { date: '', activity: '', yesCount: 0, screen: 1 };
  const icons = ['✦', '▶', '☕', '✿', '▥', '♡'];
  let noMessageIndex = 0;

  document.title = config.websiteTitle;
  document.querySelector('meta[name="theme-color"]').content = config.colors.background;
  $('site-title').textContent = config.websiteTitle;
  $('invitation-heading').textContent = config.question;
  $('recipient-line').textContent = config.recipientName ? `Hey ${config.recipientName}, I made something just for you!` : 'I made something just for you!';
  $('note-message').textContent = config.message;
  $('note-signature').textContent = config.signature || config.yourName;
  document.documentElement.style.setProperty('--pink', config.colors.background);
  document.documentElement.style.setProperty('--hot', config.colors.accent);
  document.documentElement.style.setProperty('--deep', config.colors.deep);
  document.documentElement.style.setProperty('--cream', config.colors.cream);
  for (const [kind, path] of Object.entries(config.characterImages || {})) {
    if (!path || !['cat', 'bunny'].includes(kind)) continue;
    document.querySelectorAll(`.sprite.${kind}`).forEach((sprite) => {
      sprite.style.backgroundImage = `url(${JSON.stringify(path)})`;
      sprite.style.backgroundRepeat = 'no-repeat';
      sprite.style.backgroundPosition = 'center';
      sprite.style.backgroundSize = 'contain';
      sprite.classList.add('custom-illustration');
    });
  }

  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  $('date-input').min = todayString;

  const goTo = (number) => {
    state.screen = number;
    screens.forEach((screen, index) => {
      const active = index === number - 1;
      screen.classList.toggle('active', active);
      screen.setAttribute('aria-hidden', String(!active));
    });
    document.documentElement.style.setProperty('--step', number);
    $('step-label').textContent = `${number} / 6`;
    if (number === 5) celebrate(38);
  };
  const celebrate = (count = 20) => {
    const layer = $('particles');
    const glyphs = ['♥', '♡', '✦', '✧', '✿'];
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'particle';
      particle.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.setProperty('--duration', `${2.2 + Math.random() * 2.7}s`);
      particle.style.setProperty('--size', `${13 + Math.random() * 17}px`);
      particle.style.setProperty('--sway', `${-75 + Math.random() * 150}px`);
      layer.append(particle);
      setTimeout(() => particle.remove(), 5100);
    }
  };

  const yes = $('yes-btn');
  const growYes = () => {
    state.yesCount++;
    const scale = Math.min(1.28, 1.04 + state.yesCount * 0.045);
    yes.style.transform = `scale(${scale})`;
  };
  yes.addEventListener('click', () => { celebrate(26); setTimeout(() => goTo(2), 460); });

  const no = $('no-btn');
  const noMessages = ['Babe please :(', 'Heart broken </3', 'Psst… there is only one right answer ♡'];
  const reactToNo = (moveAway) => {
    growYes();
    $('no-message').textContent = noMessages[noMessageIndex % noMessages.length];
    noMessageIndex++;
    if (moveAway) {
      const dx = (Math.random() > .5 ? 1 : -1) * (34 + Math.random() * 48);
      const dy = (Math.random() > .5 ? 1 : -1) * (12 + Math.random() * 20);
      no.style.left = `${dx}px`;
      no.style.top = `${dy}px`;
    }
  };
  no.addEventListener('pointerenter', (event) => { if (event.pointerType !== 'touch') reactToNo(true); });
  no.addEventListener('click', () => reactToNo(false));

  $('to-date').addEventListener('click', () => goTo(3));
  $('date-input').addEventListener('input', (event) => {
    state.date = event.target.value;
    $('date-error').textContent = '';
    if (state.date && state.date < todayString) {
      state.date = '';
      event.target.value = '';
      $('date-error').textContent = 'Please choose today or a future day.';
    }
    if (state.date) {
      const [year, month, day] = state.date.split('-');
      $('selected-date-display').textContent = `Selected: ${month}/${day}/${year}`;
    } else {
      $('selected-date-display').textContent = '';
    }
  });
  $('to-activity').addEventListener('click', () => {
    if (!state.date) {
      $('date-error').textContent = 'Pick a date first, cutie!';
      $('date-input').focus();
      return;
    }
    goTo(4);
  });

  const activityGrid = $('activity-grid');
  config.activities.forEach((activity, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'activity-card';
    card.setAttribute('aria-pressed', 'false');
    const icon = document.createElement('span');
    icon.className = 'activity-icon';
    icon.textContent = icons[index] || '♡';
    const label = document.createElement('span');
    label.textContent = activity;
    card.append(icon, label);
    card.addEventListener('click', () => {
      state.activity = activity;
      activityGrid.querySelectorAll('.activity-card').forEach((other) => {
        const selected = other === card;
        other.classList.toggle('selected', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      $('lock-btn').disabled = false;
      $('activity-error').textContent = '';
    });
    activityGrid.append(card);
  });

  $('lock-btn').addEventListener('click', () => {
    if (!state.activity) {
      $('activity-error').textContent = 'Choose one little adventure first.';
      return;
    }
    const [year, month, day] = state.date.split('-');
    $('confirmed-date').textContent = `${month}/${day}/${year}`;
    $('confirmed-activity').textContent = state.activity;
    goTo(5);
  });

  const overlay = $('note-overlay');
  const openNote = () => { goTo(6); overlay.classList.add('open'); overlay.setAttribute('aria-hidden', 'false'); $('close-note').focus(); };
  const closeNote = () => { overlay.classList.remove('open'); overlay.setAttribute('aria-hidden', 'true'); goTo(5); $('open-note').focus(); };
  $('open-note').addEventListener('click', openNote);
  $('close-note').addEventListener('click', closeNote);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) closeNote(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && overlay.classList.contains('open')) closeNote(); });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
