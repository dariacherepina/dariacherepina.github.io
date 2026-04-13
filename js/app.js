const cur = document.getElementById('cur');
const ring = document.getElementById('curRing');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX+'px'; cur.style.top = e.clientY+'px';
  setTimeout(() => { ring.style.left = e.clientX+'px'; ring.style.top = e.clientY+'px'; }, 80);
});
document.querySelectorAll('a,button,.project-row,.add-row').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
});

window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 30);
});

const obs = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), i*90); obs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

function openModal() { document.getElementById('overlay').classList.add('open'); }
function closeModal() { document.getElementById('overlay').classList.remove('open'); }
document.getElementById('overlay').addEventListener('click', e => { if (e.target===e.currentTarget) closeModal(); });

let count = 2;
function addProject() {
  const title = document.getElementById('m-title').value.trim();
  const desc  = document.getElementById('m-desc').value.trim();
  const tags  = document.getElementById('m-tags').value.trim();
  const demo  = document.getElementById('m-demo').value.trim();
  const gh    = document.getElementById('m-gh').value.trim();
  if (!title || !desc) { document.getElementById('m-title').style.borderBottomColor='tomato'; return; }
  count++;
  const num = String(count).padStart(2,'0');
  const chips = tags ? tags.split(',').map(t=>`<span class="p-chip">${t.trim()}</span>`).join('') : '';
  const acts = [
    demo ? `<a href="${demo}" class="p-link" target="_blank">Live →</a>` : '',
    gh   ? `<a href="${gh}"   class="p-link" target="_blank">GitHub →</a>` : ''
  ].join('');
  const row = document.createElement('div');
  row.className = 'project-row';
  row.style.cssText = 'opacity:0;transform:translateY(16px);transition:opacity .5s,transform .5s';
  row.innerHTML = `
      <span class="p-num">${num}</span>
      <div class="p-body">
        <h3 class="p-title">${title}</h3>
        <p class="p-desc">${desc}</p>
        <div class="p-chips">${chips}</div>
      </div>
      <div class="p-actions">${acts}</div>`;
  document.getElementById('projectsList').insertBefore(row, document.querySelector('.add-row'));
  setTimeout(() => { row.style.opacity='1'; row.style.transform='none'; }, 30);
  ['m-title','m-desc','m-tags','m-demo','m-gh'].forEach(id => document.getElementById(id).value='');
  document.getElementById('m-title').style.borderBottomColor='';
  closeModal();
}
