const publications = document.getElementById('publications');
const selected = document.getElementById('selected-papers');
const all = document.getElementById('all-papers');

function filterPapers(selectedOnly) {
  publications.classList.toggle('selected', selectedOnly);
  selected.setAttribute('aria-pressed', selectedOnly);
  all.setAttribute('aria-pressed', !selectedOnly);
}

function revealPaper() {
  const id = location.hash.slice(1);
  const target = document.getElementById(id.replace(/^selected-/, ''));
  if (target === all || target === selected) {
    filterPapers(target === selected);
    publications.scrollIntoView();
  } else if (target?.matches('article')) {
    if (!target.classList.contains('featured')) filterPapers(false);
    target.scrollIntoView();
  }
}

selected.addEventListener('click', () => filterPapers(true));
all.addEventListener('click', () => filterPapers(false));
document.getElementById('filters').hidden = false;
filterPapers(true);
revealPaper();
window.addEventListener('hashchange', revealPaper);
