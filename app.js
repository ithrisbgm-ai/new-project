const sidebar = document.querySelector('#sidebar');
document.querySelector('[data-sidebar-open]')?.addEventListener('click', () => sidebar?.classList.add('open'));
document.querySelector('[data-sidebar-close]')?.addEventListener('click', () => sidebar?.classList.remove('open'));

const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('[data-toast]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!toast) return;
    toast.textContent = button.dataset.toast;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  });
});

const searchModal = document.querySelector('[data-search-modal]');
document.querySelectorAll('[data-search]').forEach((button) => button.addEventListener('click', () => {
  searchModal?.removeAttribute('hidden');
  requestAnimationFrame(() => searchModal?.classList.add('show'));
  searchModal?.querySelector('input')?.focus();
}));
const closeSearch = () => {
  searchModal?.classList.remove('show');
  setTimeout(() => searchModal?.setAttribute('hidden', ''), 160);
};
document.querySelector('[data-search-close]')?.addEventListener('click', closeSearch);
searchModal?.addEventListener('click', (event) => { if (event.target === searchModal) closeSearch(); });
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector('[data-search]')?.click();
  }
  if (event.key === 'Escape') closeSearch();
});

const candidateData = {
  ananya: { initials: 'AS', name: 'Ananya Sharma', role: 'Senior Product Designer · 6.8 years', score: 94, className: 'coral', reason: 'Ananya led two enterprise design systems, improved task completion by 31% and has direct regulated-finance experience.' },
  arjun: { initials: 'AR', name: 'Arjun Rao', role: 'Product Designer · 5.2 years', score: 91, className: 'blue', reason: 'Arjun combines B2B SaaS product depth with strong analytics workflows and cross-functional delivery evidence.' },
  meera: { initials: 'MN', name: 'Meera Nair', role: 'UX Designer · 4.9 years', score: 89, className: 'mint', reason: 'Meera demonstrates accessibility leadership, healthcare domain knowledge and rigorous usability-testing practice.' },
  karthik: { initials: 'KK', name: 'Karthik Kumar', role: 'Interaction Designer · 4.4 years', score: 86, className: 'gold', reason: 'Karthik brings strong mobile interaction craft, motion principles and measurable testing outcomes.' }
};

document.querySelectorAll('[data-candidate]').forEach((row) => {
  row.addEventListener('click', () => {
    document.querySelectorAll('[data-candidate]').forEach((item) => item.classList.remove('selected'));
    row.classList.add('selected');
    const person = candidateData[row.dataset.candidate];
    const detail = document.querySelector('#candidateDetail');
    if (!detail || !person) return;
    const avatar = detail.querySelector('.candidate-avatar');
    avatar.textContent = person.initials;
    avatar.className = `candidate-avatar large ${person.className}`;
    detail.querySelector('h2').textContent = person.name;
    detail.querySelector('.detail-header p').textContent = person.role;
    detail.querySelector('.score-orbit strong').textContent = person.score;
    detail.querySelector('.ai-rationale p').innerHTML = `<strong>Why ranked #${[...document.querySelectorAll('[data-candidate]')].indexOf(row) + 1}?</strong>${person.reason}`;
  });
});
