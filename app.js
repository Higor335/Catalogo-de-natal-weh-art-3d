'use strict';

const PHONE = '5567998325268';
const KEY = 'wehart-decorativos-cart-v1';
const TIERS = [[8, 15], [5, 11], [3, 7]];
const COLORS = ['Branco', 'Preto', 'Bege', 'Marrom', 'Vermelho', 'Verde', 'Azul', 'Amarelo'];
const PACK_DISCOUNTS = [0, 0, 8, 12];
const products = new Map(PRODUCTS.map(product => [product.id, product]));
const $ = id => document.getElementById(id);
const grid = $('product-grid');
const detail = $('detail-view');
const cart = $('cart');
const money = cents => (cents / 100).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
const countLabel = n => n + (n === 1 ? ' peça' : ' peças');
const lineKey = ({id, size, pack, colors}) => [id, size, pack, ...colors].join(':');
const measure = variant => variant.detail ?? variant.cm + ' cm';
const SIZE_NAMES = {P: 'Essencial', M: 'Padrão', G: 'Grande'};
const sizeName = variant => SIZE_NAMES[variant.label] ?? variant.label;
const titleOf = variant => sizeName(variant) + ' · ' + measure(variant);
const packPrice = (unit, pack) => Math.round(unit * pack * (100 - PACK_DISCOUNTS[pack]) / 100);

function linePrice(variant, pack) {
  return variant.fixed ? variant.cents : packPrice(variant.cents, pack);
}

function restore(raw) {
  try {
    const entries = JSON.parse(raw);
    if (!Array.isArray(entries)) return [];
    return entries.flatMap(({id, size, quantity, pack = 1, colors = []}) => {
      const product = products.get(id);
      if (!product?.sizes.some(option => option.label === size)
        || !Number.isInteger(quantity) || quantity < 1 || quantity > 99
        || !Number.isInteger(pack) || pack < 1 || pack > (product.pack ? 3 : 1)) return [];
      const colorCount = product.chooseColor ? (size === 'Coleção' ? 3 : pack) : 0;
      const palette = Array.isArray(colors) && colors.length === colorCount && colors.every(color => COLORS.includes(color))
        ? colors : Array(colorCount).fill('Branco');
      return [{id, size, quantity, pack, colors: palette}];
    });
  } catch {
    return [];
  }
}
let selected = [];
try { selected = restore(localStorage.getItem(KEY)); } catch {}

function save(message) {
  try { localStorage.setItem(KEY, JSON.stringify(selected)); } catch {}
  redrawCart();
  $('announcement').textContent = message;
}

function order() {
  const lines = selected.map(item => {
    const product = products.get(item.id);
    const variant = product.sizes.find(size => size.label === item.size);
    return {...item, product, variant, cents: linePrice(variant, item.pack)};
  });
  const count = lines.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = lines.reduce((sum, item) => sum + item.quantity * item.cents, 0);
  const eligible = lines.filter(item => !item.variant.fixed && item.pack === 1);
  const qualifying = eligible.reduce((sum, item) => sum + item.quantity, 0);
  const percent = TIERS.find(([minimum]) => qualifying >= minimum)?.[1] ?? 0;
  const eligibleSubtotal = eligible.reduce((sum, item) => sum + item.quantity * item.cents, 0);
  const discount = Math.round(eligibleSubtotal * percent / 100);
  return {lines, count, qualifying, subtotal, percent, discount, total: subtotal - discount};
}

function lineDetails({variant, pack, colors}) {
  return [titleOf(variant), ...(pack > 1 ? [pack + ' renas no kit'] : []),
    ...(colors.length ? ['Cores: ' + colors.join(', ')] : [])].join(' · ');
}

function redrawCart() {
  const current = order();
  $('cart-count').textContent = current.count;
  $('floating-count').textContent = current.count;
  $('floating-cart').hidden = !current.count;
  $('floating-cart').setAttribute('aria-label', 'Abrir carrinho, ' + countLabel(current.count));
  $('drawer-count').textContent = countLabel(current.count);
  $('cart-items').innerHTML = current.lines.map(item => {
    const {product, variant, quantity, cents} = item;
    const key = lineKey(item);
    return `<li>
      <img src="${product.media}/capa.webp" alt="" width="52" height="52">
      <div><p>${product.title}</p><small>${lineDetails(item)} · ${money(cents)} por opção</small>
      <div class="stepper"><button type="button" class="button outline" data-change="-1" data-line="${key}" aria-label="Diminuir ${product.title}, opção ${sizeName(variant)}">−</button>
      <output aria-label="Quantidade">${quantity}</output>
      <button type="button" class="button outline" data-change="1" data-line="${key}" aria-label="Aumentar ${product.title}, opção ${sizeName(variant)}" ${quantity === 99 ? 'disabled' : ''}>+</button></div></div>
      <button class="button outline close" type="button" data-change="remove" data-line="${key}" aria-label="Remover ${product.title}, opção ${sizeName(variant)}">×</button>
    </li>`;
  }).join('');
  const next = [...TIERS].reverse().find(([minimum]) => current.qualifying < minimum);
  $('cart-subtotal').textContent = money(current.subtotal);
  $('cart-savings').hidden = !current.discount;
  $('cart-discount-label').textContent = 'Desconto do kit (' + current.percent + '%)';
  $('cart-discount').textContent = '− ' + money(current.discount);
  const savings = current.discount ? 'Você já economiza ' + money(current.discount) + '. ' : '';
  const missing = next ? next[0] - current.qualifying : 0;
  $('cart-price-note').textContent = current.count
    ? savings + (next
      ? (missing === 1 ? 'Mais 1 peça elegível libera ' : 'Mais ' + countLabel(missing) + ' elegíveis liberam ') + next[1] + '% nas peças elegíveis.'
      : 'Você atingiu o maior desconto do kit!')
    : 'Escolha seus decorativos. A partir de 3 peças elegíveis, o desconto é de ' + TIERS.at(-1)[1] + '%.';
  $('cart-total').textContent = money(current.total);
  $('checkout').disabled = !current.count;
}

function showCart() {
  if (!cart.open) cart.showModal();
}

const groups = ['Todos', 'Presépios', 'Articulados', 'Outros decorativos'];
let activeGroup = groups[0];
const search = $('product-search');
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function groupFor(product) {
  if (product.type === 'Presépio') return groups[1];
  if (normalize(product.type).includes('articulado') || normalize(product.title).includes('articulad')) return groups[2];
  return groups[3];
}

function renderCatalog() {
  const query = normalize(search.value.trim());
  const matches = PRODUCTS.filter(product =>
    (activeGroup === groups[0] || groupFor(product) === activeGroup)
    && normalize(product.title + ' ' + product.type).includes(query));
  $('model-count').textContent = matches.length + (matches.length === 1 ? ' decorativo' : ' decorativos');
  grid.innerHTML = matches.map((product, index) => `
    <article class="card">
      <a class="card-photo" href="#modelo/${product.id}" aria-label="Ver ${product.title}">
        <img src="${product.media}/capa.webp" alt="${product.photos[0]}" loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">
      </a>
      <div class="card-content">
        <p class="eyebrow">${product.type}</p>
        <h3>${product.title}</h3>
        <p class="card-cost">A partir de <strong>${money(Math.min(...product.sizes.map(size => size.cents)))}</strong></p>
        <a class="button outline card-link" href="#modelo/${product.id}">Ver detalhes</a>
      </div>
    </article>`).join('') || '<p class="empty-results">Nenhum decorativo encontrado. Tente outro nome ou categoria.</p>';
}

function renderDetail(product) {
  detail.innerHTML = `
    <a class="back details-link" href="#modelos">Voltar ao catálogo</a>
    <div class="detail-layout">
      <header class="product-heading">
        <p class="eyebrow">${product.type}</p>
        <h1 id="detail-title" tabindex="-1">${product.title}</h1>
        <p class="description">${product.description}</p>
      </header>
      <section class="gallery" aria-label="Galeria de ${product.title}">
        <figure class="main-photo"><img id="active-photo" src="${product.media}/foto-1.webp" alt="${product.photos[0]}"></figure>
        ${product.chooseColor ? `<figure id="color-preview" class="color-preview" hidden>
          <div id="preview-images" class="preview-images"></div>
          <figcaption>Prévia da cor. O tom final pode variar conforme o filamento ou o acabamento.</figcaption>
        </figure>
        <div class="gallery-switch" role="group" aria-label="Visualização do produto">
          <button type="button" data-gallery="preview" aria-pressed="false">Prévia da cor</button>
          <button type="button" data-gallery="photo" aria-pressed="true">Foto do catálogo</button>
        </div>` : ''}
        ${product.photos.length > 1 ? `<div class="thumbs" role="group" aria-label="Fotos do produto">
          ${product.photos.map((alt, index) => `<button type="button" data-photo="${index}" aria-label="${alt}" aria-pressed="${index === 0}"><img src="${product.media}/foto-${index + 1}.webp" alt=""></button>`).join('')}
        </div>` : ''}
      </section>
      <div class="detail-copy">
        <form id="piece-form">
          <fieldset>
            <legend>${product.optionTitle ?? 'Escolha o tamanho'}</legend>
            <div class="sizes">${product.sizes.map((size, index) => `
              <label><input type="radio" name="size" value="${size.label}" ${index === 0 ? 'checked' : ''}>
              <span class="size-card"><span class="size-name">${sizeName(size)}</span>
              <span class="size-measure">${measure(size)}</span><strong class="size-price">${money(size.cents)}</strong>
              ${size.compare ? `<small class="variant-saving">Economize ${Math.round(100 * (size.compare - size.cents) / size.compare)}%</small>` : ''}</span></label>`).join('')}</div>
          </fieldset>
          ${product.pack ? `<label class="config-field">Quantidade de renas
            <select name="pack"><option value="1">1 rena</option><option value="2">2 renas · 8% de desconto</option><option value="3">3 renas · 12% de desconto</option></select></label>` : ''}
          ${product.chooseColor ? '<div id="color-options" class="color-options"></div><button type="button" class="preview-jump details-link">Ver prévia da cor</button>' : ''}
          <div class="product-order">
            <p class="option-summary"><span>Valor da opção</span><strong id="option-total" aria-live="polite"></strong></p>
            <button type="submit" class="button primary">Adicionar ao carrinho</button>
          </div>
        </form>
        <p class="product-note"><strong>Impresso sob encomenda em PLA</strong>
        Medidas aproximadas. As imagens são ilustrativas. O acabamento e o prazo são combinados pelo WhatsApp.</p>
      </div>
    </div>`;
  const form = $('piece-form');
  const getVariant = () => product.sizes.find(option => option.label === form.elements.size.value);
  function showGallery(mode) {
    const preview = mode === 'preview';
    $('color-preview').hidden = !preview;
    $('active-photo').closest('figure').hidden = preview;
    detail.querySelectorAll('[data-gallery]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.gallery === mode)));
  }

  function configure(colorChanged = false) {
    const variant = getVariant();
    const pack = Number(form.elements.pack?.value ?? 1);
    $('option-total').textContent = money(linePrice(variant, pack));
    if (!product.chooseColor) return;
    const choices = $('color-options');
    const old = [...choices.querySelectorAll('select')].map(select => select.value);
    const collection = variant.label === 'Coleção';
    const count = collection ? 3 : pack;
    if (old.length !== count) {
      choices.innerHTML = Array.from({length: count}, (_, index) => {
        const label = collection ? 'Cor · ' + product.sizes[index].cm + ' cm'
          : count === 1 ? 'Cor' : 'Cor da rena ' + (index + 1);
        return `<label class="config-field">${label}<select name="color">
          ${COLORS.map(color => `<option ${old[index] === color ? 'selected' : ''}>${color}</option>`).join('')}</select></label>`;
      }).join('');
    }
    const colors = [...choices.querySelectorAll('select')].map(select => select.value);
    const previews = $('preview-images');
    previews.classList.toggle('preview-kit', count > 1);
    previews.innerHTML = colors.map((color, index) => {
      const label = count === 1 ? color
        : collection ? product.sizes[index].cm + ' cm · ' + color
        : 'Rena ' + (index + 1) + ' · ' + color;
      return `<div><img class="color-render" width="620" height="620" src="${product.media}/cores/${color.toLowerCase()}.webp"
        alt="${product.title}, prévia em ${color.toLowerCase()}">
        <p>${label}</p></div>`;
    }).join('');
    if (colorChanged) showGallery('preview');
  }

  if (product.chooseColor) {
    detail.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => showGallery(button.dataset.gallery)));
    detail.querySelector('.preview-jump').addEventListener('click', () => {
      showGallery('preview');
      $('color-preview').scrollIntoView({block: 'nearest'});
      detail.querySelector('[data-gallery="preview"]').focus({preventScroll: true});
    });
  }
  form.addEventListener('change', event => configure(event.target.name === 'color' || event.target.name === 'pack' || event.target.name === 'size'));
  configure();
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const item = {id: product.id, size: getVariant().label, pack: Number(fields.get('pack') ?? 1), colors: fields.getAll('color')};
    const existing = selected.find(line => lineKey(line) === lineKey(item));
    if (!existing) selected.push({...item, quantity: 1});
    else if (existing.quantity < 99) existing.quantity++;
    save('Carrinho atualizado.');
    showCart();
  });
  detail.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
    const i = Number(button.dataset.photo);
    $('active-photo').src = product.media + '/foto-' + (i + 1) + '.webp';
    $('active-photo').alt = product.photos[i];
    detail.querySelectorAll('[data-photo]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
}

function route(focus) {
  const hash = location.hash;
  const product = hash.startsWith('#modelo/') ? products.get(hash.slice(8)) : null;
  $('catalog-view').hidden = Boolean(product);
  detail.hidden = !product;
  document.title = (product?.title ?? 'Decorativos de Natal') + ' | WehART modelagem 3D';
  if (product) {
    renderDetail(product);
    window.scrollTo(0, 0);
    if (focus) $('detail-title').focus({preventScroll: true});
  } else {
    detail.replaceChildren();
    const target = hash === '#modelos' ? $('modelos') : hash === '#conteudo' ? $('conteudo') : null;
    if (target) {
      target.scrollIntoView();
      if (focus) (hash === '#modelos' ? $('models-title') : target).focus({preventScroll: true});
    } else if (focus) {
      window.scrollTo(0, 0);
      $('hero-title').focus({preventScroll: true});
    }
  }
}

$('open-cart').addEventListener('click', showCart);
$('floating-cart').addEventListener('click', showCart);
$('close-cart').addEventListener('click', () => cart.close());
$('continue-shopping').addEventListener('click', () => {
  cart.close();
  if (location.hash === '#modelos') $('models-title').focus();
  else location.hash = '#modelos';
});
cart.addEventListener('click', event => {
  if (event.target === cart && event.clientX < cart.getBoundingClientRect().left) cart.close();
});
$('cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-change]');
  if (!button) return;
  const item = selected.find(line => lineKey(line) === button.dataset.line);
  if (!item) return;
  if (button.dataset.change === 'remove') item.quantity = 0;
  else item.quantity = Math.min(99, item.quantity + Number(button.dataset.change));
  selected = selected.filter(line => line.quantity > 0);
  save('Quantidade atualizada.');
  const actions = [...$('cart-items').querySelectorAll('[data-change]')];
  const replacement = actions.find(action => action.dataset.line === button.dataset.line && action.dataset.change === button.dataset.change && !action.disabled);
  (replacement ?? actions[0] ?? $('close-cart')).focus();
});

$('checkout').addEventListener('click', () => {
  const current = order();
  if (!current.count) return;
  const note = $('order-note').value.trim();
  const lines = current.lines.map(item =>
    '* ' + item.quantity + ' × ' + item.product.title + ' — ' + lineDetails(item) + ' — ' + money(item.cents * item.quantity));
  const message = [
    'Olá! Gostaria de encomendar estas peças físicas do catálogo de Natal da WehART:',
    '', lines.join('\n\n'), '', '',
    'Subtotal: ' + money(current.subtotal),
    'Desconto: ' + current.percent + '% (' + money(current.discount) + ')',
    'Total das decorações: ' + money(current.total),
    ...(note ? ['Cores e personalização: ' + note] : []),
    '', 'Podemos combinar o prazo?'
  ].join('\n');
  window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
});

window.addEventListener('hashchange', () => route(true));
window.addEventListener('storage', event => {
  if (event.key !== KEY && event.key !== null) return;
  selected = restore(event.newValue);
  redrawCart();
});
$('discount-terms').innerHTML = [...TIERS].reverse().map(([minimum, percent]) => `
  <li><span>A partir de ${minimum} peças elegíveis</span><strong>${percent}%</strong><span>de desconto</span></li>`).join('');
$('categories').innerHTML = groups.map(group =>
  `<button type="button" aria-pressed="${group === activeGroup}">${group}</button>`).join('');
$('categories').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  activeGroup = button.textContent;
  $('categories').querySelectorAll('button').forEach(item =>
    item.setAttribute('aria-pressed', String(item === button)));
  renderCatalog();
});
search.addEventListener('input', renderCatalog);
renderCatalog();
route(false);
redrawCart();

