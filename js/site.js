// Box expansion: project boxes grow to fill the screen, then open the project page.
// Gallery boxes grow the same way and show the photo full screen.

function grow(el, colour, done) {
  const r = el.getBoundingClientRect();
  const x = document.createElement('div');
  x.className = 'expander';
  Object.assign(x.style, {
    top: r.top + 'px', left: r.left + 'px', width: r.width + 'px', height: r.height + 'px'
  });
  document.body.appendChild(x);
  x.getBoundingClientRect(); // lock in the start position before animating
  Object.assign(x.style, {
    top: '0px', left: '0px', width: '100vw', height: '100vh', borderRadius: '0px', background: colour
  });
  x.addEventListener('transitionend', () => done(x), { once: true });
}

const paper = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim();

// Project boxes
document.querySelectorAll('a.card').forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    grow(card, paper, () => { window.location.href = card.href; });
  });
});

// Gallery: click a photo to view it full size; click again or press Esc to close
document.querySelectorAll('.photo img').forEach(img => {
  img.closest('.photo').addEventListener('click', () => {
    const v = document.createElement('div');
    v.className = 'viewer';
    v.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    document.body.appendChild(v);
    requestAnimationFrame(() => v.classList.add('open'));
    const close = () => {
      v.classList.remove('open');
      setTimeout(() => v.remove(), 250);
      document.removeEventListener('keydown', esc);
    };
    const esc = e => { if (e.key === 'Escape') close(); };
    v.addEventListener('click', close);
    document.addEventListener('keydown', esc);
  });
});

// Coming back with the browser's Back button: clear any leftover expanded box
window.addEventListener('pageshow', () => {
  document.querySelectorAll('.expander, .viewer').forEach(n => n.remove());
});

// Slideshow: fades between photos every 5 s; arrows step manually; hover pauses.
document.querySelectorAll('.slides').forEach(show => {
  const imgs = [...show.querySelectorAll('img')];
  if (imgs.length === 0) return;
  let i = 0;
  imgs[0].classList.add('on');
  if (imgs.length < 2) return;

  const ui = document.createElement('div');
  ui.className = 'slide-ui';
  ui.innerHTML = '<button aria-label="Previous">‹</button><span class="count"></span><button aria-label="Next">›</button>';
  show.appendChild(ui);
  const count = ui.querySelector('.count');

  const go = n => {
    imgs[i].classList.remove('on');
    i = (n + imgs.length) % imgs.length;
    imgs[i].classList.add('on');
    count.textContent = (i + 1) + ' / ' + imgs.length;
  };
  go(0);

  const [prev, next] = ui.querySelectorAll('button');
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));

  let timer = setInterval(() => go(i + 1), 5000);
  show.addEventListener('mouseenter', () => clearInterval(timer));
  show.addEventListener('mouseleave', () => { timer = setInterval(() => go(i + 1), 5000); });
});