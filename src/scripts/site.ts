const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// Mobile menu
const toggle = document.querySelector<HTMLButtonElement>('.toggle');
const menu = document.getElementById('site-menu');
const setMenu = (open: boolean) => {
  if (!toggle) return;
  root.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('span')!.textContent = open ? toggle.dataset.close! : toggle.dataset.open!;
  toggle.querySelector('path')!.setAttribute('d', open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16');
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => (e.target as Element).closest('a') && setMenu(false));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('menu-open')) {
    setMenu(false);
    toggle?.focus();
  }
});
matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && setMenu(false));

// Current section in the menu, and language links that keep your place
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-section]')];
const langs = [...document.querySelectorAll<HTMLAnchorElement>('[data-lang]')];
const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
if (sections.length > 1) {
  const update = () => {
    const line = innerHeight * 0.4;
    let active = sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1) ?? sections[0];
    if (scrollY + innerHeight >= document.body.scrollHeight - 4) active = sections.at(-1)!;
    links.forEach((a) => (a.dataset.section === active.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    langs.forEach((a) => (a.hash = active.id === 'home' ? '' : active.id));
  };
  let queued = false;
  const onScroll = () => {
    root.classList.toggle('scrolled', scrollY > 40);
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
} else {
  root.classList.add('scrolled');
}

// Pause animations that cannot be seen
const live = document.querySelectorAll('[data-live]');
const watcher = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('asleep', !e.isIntersecting)), { rootMargin: '80px' });
live.forEach((el) => watcher.observe(el));

// Depth: the desk and the clock shift apart as the pointer moves
const stage = document.querySelector<HTMLElement>('.stage');
if (stage && matchMedia('(hover: hover) and (min-width: 901px)').matches) {
  addEventListener('pointermove', (e) => {
    if (reduced.matches || scrollY > innerHeight) return;
    stage.style.setProperty('--px', String((e.clientX / innerWidth - 0.5) * 2));
    stage.style.setProperty('--py', String((e.clientY / innerHeight - 0.5) * 2));
  }, { passive: true });
}

// Gallery filter
const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const setFilter = (value: string) => {
  filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
  document.querySelectorAll<HTMLElement>('[data-group]').forEach((g) => (g.hidden = value !== 'all' && g.dataset.group !== value));
};
filters.forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter!)));

// Contact form
const form = document.querySelector<HTMLFormElement>('form[data-contact]');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const { to, key, subject, sending, sent, opened, failed } = form.dataset as Record<string, string>;
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  const button = form.querySelector<HTMLButtonElement>('button')!;
  const data = new FormData(form);
  if (data.get('botcheck')) return;
  if (!key) {
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = opened;
    return;
  }
  data.set('access_key', key);
  data.set('subject', subject);
  button.disabled = true;
  status.textContent = sending;
  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    const json = await res.json();
    if (!res.ok || !json.success) throw new Error('not sent');
    form.reset();
    status.textContent = sent;
  } catch {
    status.textContent = failed;
  } finally {
    button.disabled = false;
  }
});
