

const state = {
  currentPage: 1,
  perPage: 20,
  totalCount: 0,
  jumpStep: 5,
};

function getTotalPages() {
  return Math.ceil(state.totalCount / state.perPage);
}

function setPage(page) {
  const total = getTotalPages();
  state.currentPage = Math.max(1, Math.min(page, total));
}

function renderPageInfo() {
  const total = getTotalPages();
  document.getElementById('page-info').textContent =
    `Pág. ${state.currentPage} / ${total}`;
}

function makeBtn(label, targetPage, extraClass = '') {
  const total = getTotalPages();
  const btn = document.createElement('button');
  btn.className = 'btn ' + extraClass;
  btn.innerHTML = label;
  btn.disabled =
    targetPage < 1 ||
    targetPage > total ||
    targetPage === state.currentPage;
  btn.addEventListener('click', () => {
    setPage(targetPage);
    loadPokemon();
  });
  return btn;
}

function renderPagination() {
  const total = getTotalPages();
  const cur   = state.currentPage;
  const jump  = state.jumpStep;
  const container = document.getElementById('pagination');
  container.innerHTML = '';

  container.appendChild(makeBtn('<span class="btn-sym">|◀</span>', 1));
  container.appendChild(makeBtn('<span class="btn-sym">◀◀</span>', cur - jump));
  container.appendChild(makeBtn('<span class="btn-sym">◀</span>',  cur - 1));

  const WINDOW = 2;
  let start = Math.max(1, cur - WINDOW);
  let end   = Math.min(total, cur + WINDOW);
  if (cur - WINDOW <= 1)     end   = Math.min(total, 1 + WINDOW * 2);
  if (cur + WINDOW >= total) start = Math.max(1, total - WINDOW * 2);

  if (start > 1) {
    container.appendChild(makeBtn('1', 1));
    if (start > 2) {
      const dots = document.createElement('span');
      dots.className = 'ellipsis';
      dots.textContent = '…';
      container.appendChild(dots);
    }
  }

  for (let i = start; i <= end; i++) {
    container.appendChild(makeBtn(i, i, i === cur ? 'active' : ''));
  }

  if (end < total) {
    if (end < total - 1) {
      const dots = document.createElement('span');
      dots.className = 'ellipsis';
      dots.textContent = '…';
      container.appendChild(dots);
    }
    container.appendChild(makeBtn(total, total));
  }

  container.appendChild(makeBtn('<span class="btn-sym">▶</span>',  cur + 1));
  container.appendChild(makeBtn('<span class="btn-sym">▶▶</span>', cur + jump));
  container.appendChild(makeBtn('<span class="btn-sym">▶|</span>', total));
}