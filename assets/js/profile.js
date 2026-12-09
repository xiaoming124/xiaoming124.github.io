for (const filters of document.querySelectorAll('.publication-filters')) {
  const papers = [...filters.parentElement.querySelectorAll('.publication-list .publication')];
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const status = filters.querySelector('.result-count');

  function matches(paper, filter) {
    if (filter === 'All') return true;
    if (filter === 'First-Author') return paper.dataset.firstAuthor === 'true';
    return paper.dataset.topic === filter;
  }

  for (const button of buttons) {
    const count = button.querySelector('.filter-count');
    if (count) {
      const total = papers.filter(paper => matches(paper, button.dataset.filter)).length;
      count.textContent = `(${total})`;
    }
  }

  function select(button) {
    for (const item of buttons) {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    }

    let visibleCount = 0;
    for (const paper of papers) {
      paper.hidden = !matches(paper, button.dataset.filter);
      if (!paper.hidden) visibleCount++;
    }

    status.textContent = `${visibleCount} ${visibleCount === 1 ? 'publication' : 'publications'}`;
  }

  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (button) select(button);
  });

  select(buttons[0]);
  filters.hidden = false;
}
