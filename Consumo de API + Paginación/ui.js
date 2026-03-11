/* ═══════════════════════════════════════════════
   ui.js — Renderizado en la interfaz
═══════════════════════════════════════════════ */

const TYPE_COLORS = {
  fire:     '#ff7c3a',
  water:    '#5ba4ff',
  grass:    '#5dde6a',
  electric: '#ffd700',
  psychic:  '#f06292',
  ice:      '#80deea',
  dragon:   '#9575cd',
  dark:     '#9b89c4',
  fairy:    '#f48fb1',
  normal:   '#bdbdbd',
  fighting: '#ef5350',
  flying:   '#90caf9',
  poison:   '#ce93d8',
  ground:   '#ffcc80',
  rock:     '#d7ccc8',
  bug:      '#aed581',
  ghost:    '#b39ddb',
  steel:    '#cfd8dc',
};

function showLoading(on) {
  document.getElementById('loading').style.display = on ? 'flex' : 'none';
  document.getElementById('grid').style.display    = on ? 'none' : 'grid';
}

function showError(msg) {
  document.getElementById('error-text').textContent = msg;
  document.getElementById('error-msg').style.display = 'block';
  document.getElementById('grid').style.display      = 'none';
  document.getElementById('pagination').innerHTML    = '';
  document.getElementById('page-info').textContent   = '—';
}

function hideError() {
  document.getElementById('error-msg').style.display = 'none';
}

function renderGrid(pokemons) {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  pokemons.forEach(pokemon => {
    const types        = pokemon.types.map(t => t.type.name);
    const primaryColor = TYPE_COLORS[types[0]] || '#e3000b';
    const imgSrc =
      pokemon.sprites.other?.['official-artwork']?.front_default ||
      pokemon.sprites.front_default ||
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;

    const card = document.createElement('div');
    card.className = 'poke-card';
    card.style.setProperty('--type-color', primaryColor);
    card.innerHTML = `
      <div class="poke-id">#${String(pokemon.id).padStart(4, '0')}</div>
      <div class="poke-img-wrap">
        <img class="poke-img" src="${imgSrc}" alt="${pokemon.name}" loading="lazy" />
      </div>
      <div class="poke-name">${pokemon.name}</div>
      <div class="poke-types">
        ${types.map(t => `<span class="type-badge type-${t}">${t}</span>`).join('')}
      </div>
    `;
    grid.appendChild(card);
  });
}