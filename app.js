'use strict';

const PHONE = '5567998325268';
const KEY = 'wehart-decorativos-cart-v1';
const TIERS = [[8, 12], [5, 9], [3, 5]];
const products = new Map(PRODUCTS.map(product => [product.id, product]));
const $ = id => document.getElementById(id);
const grid = $('product-grid');
const detail = $('detail-view');
const cart = $('cart');
const money = cents => (cents / 100).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
const countLabel = n => n + (n === 1 ? ' peça' : ' peças');
const lineKey = (id, size) => id + ':' + size;

function restore(raw) {
  try {
    const entries = JSON.parse(raw);
    if (!Array.isArray(entries)) return [];
    return entries.filter(({id, size, quantity}) => {
      const product = products.get(id);
      return product && !product.status && product.sizes.some(option => option.label === size)
        && Number.isInteger(quantity) && quantity > 0 && quantity <= 99;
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
    return {...item, product, variant: product.sizes.find(size => size.label === item.size)};
  });
  const count = lines.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = lines.reduce((sum, item) => sum + item.quantity * item.variant.cents, 0);
  const percent = TIERS.find(([minimum]) => count >= minimum)?.[1] ?? 0;
  const discount = Math.round(subtotal * percent / 100);
  return {lines, count, subtotal, percent, discount, total: subtotal - discount};
}

function redrawCart() {
  const current = order();
  $('cart-count').textContent = current.count;
  $('floating-count').textContent = current.count;
  $('floating-cart').hidden = !current.count;
  $('floating-cart').setAttribute('aria-label', 'Abrir carrinho, ' + countLabel(current.count));
  $('drawer-count').textContent = countLabel(current.count);
  $('cart-items').innerHTML = current.lines.map(({product, variant, quantity}) => {
    const key = lineKey(product.id, variant.label);
    return `<li>
      <img src="${product.media}/capa.webp" alt="" width="52" height="52">
      <div><p>${product.title}</p><small>${variant.label} · ${variant.cm} cm · ${money(variant.cents)} por peça</small>
      <div class="stepper"><button type="button" class="button outline" data-change="-1" data-line="${key}" aria-label="Diminuir ${product.title}, tamanho ${variant.label}">−</button>
      <output aria-label="Quantidade">${quantity}</output>
      <button type="button" class="button outline" data-change="1" data-line="${key}" aria-label="Aumentar ${product.title}, tamanho ${variant.label}" ${quantity === 99 ? 'disabled' : ''}>+</button></div></div>
      <button class="button outline close" type="button" data-change="remove" data-line="${key}" aria-label="Remover ${product.title}, tamanho ${variant.label}">×</button>
    </li>`;
  }).join('');
  const next = [...TIERS].reverse().find(([minimum]) => current.count < minimum);
  $('cart-package').textContent = current.count
    ? 'Subtotal ' + money(current.subtotal) + ' · ' + (current.percent ? 'Desconto de ' + current.percent + '% (' + money(current.discount) + ')' : 'Sem desconto')
    : 'Seu carrinho está vazio.';
  $('cart-price-note').hidden = !current.count || !next;
  $('cart-price-note').textContent = next && current.count
    ? 'Adicione mais ' + countLabel(next[0] - current.count) + ' para ter ' + next[1] + '% de desconto.'
    : '';
  $('cart-total').textContent = money(current.total);
  $('checkout').disabled = !current.count;
}

function showCart() {
  if (!cart.open) cart.showModal();
}

function renderCatalog() {
  $('model-count').textContent = PRODUCTS.length + ' modelos';
  $('discount-terms').textContent = [...TIERS].reverse()
    .map(([quantity, percent]) => quantity + '+ peças: ' + percent + '%').join(' · ');
  grid.innerHTML = PRODUCTS.map((product, index) => `
    <article class="card">
      <a class="card-photo" href="#modelo/${product.id}" aria-label="Ver ${product.title}">
        <img src="${product.media}/capa.webp" alt="${product.photos[0]}" loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">
      </a>
      <div class="card-content">
        <p class="eyebrow">${product.type}</p>
        <h3>${product.title}</h3>
        <p class="card-cost">${product.status ? 'Em exposição' : 'A partir de ' + money(product.sizes[0].cents)}</p>
        <a class="button outline card-link" href="#modelo/${product.id}">${product.status ? 'Ver detalhes' : 'Escolher tamanho'}</a>
      </div>
    </article>`).join('');
}

function renderDetail(product) {
  detail.innerHTML = `
    <a class="back details-link" href="#modelos">Voltar ao catálogo</a>
    <div class="detail-layout">
      <section class="gallery" aria-label="Galeria de ${product.title}">
        <figure class="main-photo"><img id="active-photo" src="${product.media}/foto-1.webp" alt="${product.photos[0]}"></figure>
        ${product.photos.length > 1 ? `<div class="thumbs" role="group" aria-label="Fotos do produto">
          ${product.photos.map((alt, index) => `<button type="button" data-photo="${index}" aria-label="${alt}" aria-pressed="${index === 0}"><img src="${product.media}/foto-${index + 1}.webp" alt=""></button>`).join('')}
        </div>` : ''}
      </section>
      <div class="detail-copy">
        <p class="eyebrow">${product.type}</p>
        <h1 id="detail-title" tabindex="-1">${product.title}</h1>
        <p class="description">${product.description}</p>
        <p class="digital">Peça física impressa em PLA. Altura aproximada da peça ou do elemento mais alto do conjunto.</p>
        <form id="piece-form">
          <fieldset ${product.status ? 'disabled' : ''}>
            <legend>${product.status ? 'Tamanhos de referência' : 'Escolha o tamanho'}</legend>
            <div class="sizes">${product.sizes.map((size, index) => `
              <label><input type="radio" name="size" value="${size.label}" ${index === 0 ? 'checked' : ''}>
              <span><strong>${size.label} · ${size.cm} cm</strong><small>${money(size.cents)}</small></span></label>`).join('')}</div>
          </fieldset>
          ${product.status
            ? `<p class="availability">${product.status} · Preços de referência</p>`
            : `<div class="detail-actions"><button type="submit" class="button primary">Adicionar ao carrinho</button></div>
            <p>As fotos ilustram as formas e as cores. A pintura e os detalhes são combinados no pedido.</p>`}
        </form>
        ${product.hasVideo === false ? '' : `<section class="video-block" aria-labelledby="video-title">
          <h2 id="video-title">Vídeo demonstrativo</h2>
          <video src="${product.media}/demo.mp4" poster="${product.media}/capa.webp" controls muted playsinline preload="none" aria-label="Vídeo de ${product.title}"></video>
        </section>`}
      </div>
    </div>`;
  if (!product.status) $('piece-form').addEventListener('submit', event => {
    event.preventDefault();
    const size = new FormData(event.currentTarget).get('size');
    const existing = selected.find(item => item.id === product.id && item.size === size);
    if (!existing) selected.push({id: product.id, size, quantity: 1});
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
cart.addEventListener('click', event => {
  if (event.target === cart && event.clientX < cart.getBoundingClientRect().left) cart.close();
});
$('cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-change]');
  if (!button) return;
  const item = selected.find(line => lineKey(line.id, line.size) === button.dataset.line);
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
  const lines = current.lines.map(({product, variant, quantity}) =>
    '• ' + quantity + ' × ' + product.title + ' — ' + variant.label + ' (' + variant.cm + ' cm) — ' + money(variant.cents * quantity));
  const message = [
    'Olá! Gostaria de encomendar estas peças físicas do catálogo de Natal da WehART:',
    '', ...lines, '', 'Quantidade: ' + countLabel(current.count),
    'Subtotal: ' + money(current.subtotal),
    'Desconto: ' + current.percent + '% (' + money(current.discount) + ')',
    'Total estimado das peças: ' + money(current.total),
    ...(note ? ['Cores e personalização: ' + note] : []),
    '', 'Podemos combinar o prazo, o acabamento e o frete?'
  ].join('\n');
  window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
});

window.addEventListener('hashchange', () => route(true));
window.addEventListener('storage', event => {
  if (event.key !== KEY && event.key !== null) return;
  selected = restore(event.newValue);
  redrawCart();
});
renderCatalog();
route(false);
redrawCart();

