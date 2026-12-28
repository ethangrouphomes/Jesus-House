{
  const C = window.CHURCH, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const link = u => /^https?:\/\//i.test(u || '') ? esc(u) : '';
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const at = (d, t) => { const [h, m] = t.split(':'); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), +h, +m); };
  const clock = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''}${h < 12 ? 'am' : 'pm'}`; };
  const now = new Date();

  // next date for a weekly service / an event; null when a one-off is over
  const weekly = s => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (s.day - now.getDay() + 7) % 7);
    if (at(d, s.end) <= now) d.setDate(d.getDate() + 7);
    return at(d, s.start);
  };
  const eventDate = e => {
    if (e.date) { const [y, m, d] = e.date.split('-'), x = new Date(+y, m - 1, +d); return at(x, e.end) > now ? at(x, e.start) : null; }
    for (let i = 0; i < 3; i++) {
      const first = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const d = new Date(first.getFullYear(), first.getMonth(), 1 + (e.monthly.day - first.getDay() + 7) % 7 + (e.monthly.week - 1) * 7);
      if (at(d, e.end) > now) return at(d, e.start);
    }
    return null;
  };

  if (C.notice) {
    $('notice').hidden = false; $('notice').firstElementChild.textContent = C.notice;
    $('notice').querySelector('button').onclick = () => $('notice').hidden = true;
  }
  $('year').textContent = now.getFullYear();

  const mains = C.services.filter(s => s.main);
  const next = (mains.length ? mains : C.services).map(s => ({ s, d: weekly(s) })).sort((a, b) => a.d - b.d)[0];
  if (next) $('nextService').textContent = next.d <= now ? `${next.s.name} is on now`
    : `${next.s.name}, ${next.d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} at ${clock(next.s.start)}`;
  $('where').textContent = C.address || 'In person and online';
  $('services').innerHTML = C.services.map(s => `<li><b>${esc(s.name)}<time>${DAYS[s.day]}, ${clock(s.start)}</time></b><span>${esc(s.about)}</span></li>`).join('');
  $('parking').textContent = C.parking;
  const map = C.address && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.address);
  $('directions').innerHTML = map ? `<a class="btn wine" href="${esc(map)}">Get directions</a>` : '<a class="btn wine" href="#prayer" data-topic="Planning a visit">Tell us you\'re coming</a>';

  const events = C.events.map(e => ({ e, d: eventDate(e) })).filter(x => x.d).sort((a, b) => a.d - b.d);
  $('eventList').innerHTML = events.map(({ e, d }) => `<li><div class="date">${d.getDate()}<small>${d.toLocaleDateString('en-GB', { month: 'long' })}</small></div><div><h3>${esc(e.name)}</h3><p>${esc(e.about)}</p></div><div class="when">${DAYS[d.getDay()]}, ${clock(e.start)}</div></li>`).join('')
    || '<li>New dates are on the way. Please check back soon.</li>';

  const yt = link(C.youtube), v = C.latestSermon;
  $('watchText').textContent = yt ? 'Watch our services live on YouTube from your phone, computer or TV, and catch up on past messages whenever you like.' : "Our online service link will be posted here. In the meantime, send us a message and we'll help you join.";
  $('watchLinks').innerHTML = yt ? `<a class="btn sun" href="${yt}">Watch on YouTube</a>` : '<a class="btn sun" href="#prayer">Ask for the link</a>';
  $('screen').innerHTML = /^[\w-]{11}$/.test(v.videoId)
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.videoId}" title="${esc(v.title || 'Latest sermon')}" loading="lazy" allowfullscreen></iframe>`
    : `<svg viewBox="0 0 640 360" aria-hidden="true"><rect width="640" height="360" fill="#3f2c9c"/><path d="M170 0h70l130 360H40zM400 0h70l130 360H270z" fill="#5b46c4" opacity=".45"/><path d="M313 60h14v42h38v14h-38v110h-14V116h-38v-14h38z" fill="#ffc933"/><path d="M0 300Q320 250 640 300v60H0z" fill="#170b47"/><path d="M286 210h68l-9 84h-50z" fill="#fff3e0"/><path d="M320 210h34l-9 84h-25z" fill="#e6cfc0"/><g fill="#171230">${[30, 105, 180, 255, 330, 405, 480, 555].map((x, i) => `<circle cx="${x + 28}" cy="${314 + i % 2 * 8}" r="19"/><path d="M${x - 8} 372q6-40 36-40t36 40z"/>${i % 3 ? '' : `<path d="M${x + 52} 350l16-66 9 3-10 70z"/>`}`).join('')}</g></svg>`;

  const b = C.bank, g = link(C.giveLink);
  $('giveBox').innerHTML = (g ? `<h3>Give online</h3><p><a class="btn wine" href="${g}">Give securely</a></p>` : '')
    + (b.number ? `<h3>Bank transfer</h3><dl>${[['Bank', b.name], ['Account name', b.account], ['Account number', b.number], ['Sort code', b.sortCode]].filter(r => r[1]).map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>` : '')
    + (g || b.number ? '' : '<h3>Give in person</h3><p>You can give during any of our services. Online giving details will be posted here.</p>');

  const contact = [C.address && esc(C.address), C.phone && `<a href="tel:${esc(C.phone.replace(/[^+\d]/g, ''))}">${esc(C.phone)}</a>`, C.email && `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`].filter(Boolean);
  $('contact').innerHTML = contact.map(x => `<p>${x}</p>`).join('');
  $('f-address').textContent = C.address;
  $('social').innerHTML = [['YouTube', yt], ['Facebook', link(C.facebook)], ['Instagram', link(C.instagram)]].filter(x => x[1]).map(x => `<a href="${x[1]}">${x[0]}</a>`).join('');

  const nav = $('nav'), burger = $('burger');
  const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.textContent = open ? 'Close' : 'Menu'; };
  burger.onclick = () => menu(!nav.classList.contains('open'));
  nav.onclick = e => e.target.closest('a') && menu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  document.addEventListener('click', e => { const a = e.target.closest('[data-topic]'); if (a) $('f-topic').value = a.dataset.topic; });

  $('form').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, say = t => $('f-status').textContent = t, data = new FormData(f), btn = f.querySelector('button');
    if (C.formEndpoint) {
      btn.disabled = true; say('Sending…');
      try {
        const r = await fetch(C.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!r.ok) throw 0;
        f.reset(); say("Thank you. We've received your message.");
      } catch { say("Sorry, that didn't send. Your message is still here, so please try again."); }
      btn.disabled = false;
    } else if (C.email) {
      location.href = `mailto:${C.email}?subject=${encodeURIComponent(data.get('topic'))}&body=${encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)}`;
      say('Your email app should open with the message ready. Press send there to finish.');
    } else say("This form isn't connected yet, so your message was not sent. Please speak to us at a service.");
  };

  // ---------- motion ----------
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Loading screen: at least 1.2s so it doesn't flicker, at most 3.5s on slow connections.
  let done = false;
  const ready = () => { if (done) return; done = true; root.classList.remove('loading'); root.classList.add('ready'); setTimeout(() => $('loader').remove(), 800); reveal(); };
  const loaded = () => setTimeout(ready, calm ? 0 : Math.max(0, 1200 - performance.now()));
  if (document.readyState === 'complete') loaded(); else addEventListener('load', loaded);
  setTimeout(ready, 3500);

  // Scroll reveals. Elements are only hidden here, so the page is complete if this never runs.
  const quote = document.querySelector('blockquote');
  const groups = calm ? [] : [
    ['.band h2, .band .lead, #visit .split > div:first-child > :not(h2):not(.lead), #about .split > div:first-child > p, .foot > div', 'up'],
    ['.times, #about .pad, .screen, .givebox, #form', 'right'],
    ['.steps li, .m.glass', 'pop'],
    ['.faq, .events, .times li, .mission li, .events li', 'up']
  ];
  for (const [sel, kind] of groups) for (const el of document.querySelectorAll(sel)) {
    const i = [...el.parentElement.children].indexOf(el);
    el.classList.add('rv', kind); el.style.setProperty('--d', `${Math.min(i, 6) * 80}ms`);
  }
  if (!calm) {
    const text = quote.firstChild, words = text.textContent.trim().split(/\s+/);
    const line = document.createElement('span');
    words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--d', `${i * 90}ms`); s.textContent = w; line.append(s, ' '); });
    text.replaceWith(line);
  }
  const reveal = () => {
    const io = new IntersectionObserver(list => list.forEach(({ target: t, isIntersecting }) => {
      if (!isIntersecting) return;
      io.unobserve(t); t.classList.add('in');
      if (t !== quote) setTimeout(() => { t.classList.remove('rv', 'up', 'right', 'pop', 'in'); t.style.removeProperty('--d'); }, 1500);
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.rv').forEach(t => io.observe(t)); io.observe(quote);
  };

  // Progress line, hero depth and current menu item
  const scene = document.querySelector('.scene'), links = [...nav.querySelectorAll('a')];
  const spots = links.map(a => document.querySelector(a.getAttribute('href')));
  let tick = false;
  const onScroll = () => {
    tick = false;
    const y = scrollY, max = root.scrollHeight - innerHeight;
    $('progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (!calm && y < innerHeight * 1.2) scene.style.setProperty('--y', y);
    let cur = -1, best = -Infinity;
    spots.forEach((s, i) => { const t = s.getBoundingClientRect().top; if (t < innerHeight * .4 && t > best) { best = t; cur = i; } });
    links.forEach((a, i) => i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  const queue = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue); onScroll();
}
