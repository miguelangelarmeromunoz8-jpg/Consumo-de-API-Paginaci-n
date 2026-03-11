/* ═══════════════════════════════════════════════
   app.js — Punto de entrada principal
═══════════════════════════════════════════════ */

async function loadPokemon() {
  showLoading(true);
  hideError();
  document.getElementById('grid').innerHTML = '';

  try {
    const pageData = await fetchPage(state.currentPage, state.perPage);
    state.totalCount = pageData.count;

    const details = await Promise.all(
      pageData.results.map(p => fetchPokemonDetail(p.url))
    );

    renderGrid(details);
    renderPagination();
    renderPageInfo();

  } catch (err) {
    showError('Error al conectar con la PokéAPI: ' + err.message);
  } finally {
    showLoading(false);
  }
}

document.getElementById('per-page-select').addEventListener('change', e => {
  state.perPage = parseInt(e.target.value);
  state.currentPage = 1;
  loadPokemon();
});

document.getElementById('jump-select').addEventListener('change', e => {
  state.jumpStep = parseInt(e.target.value);
  renderPagination();
});

loadPokemon();