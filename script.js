// Datos de ejemplo: cambia nombres y categorías por referencias autorizadas.
const products = [
  {name:'Filtro de aceite',category:'motor',label:'MOTOR',description:'Elemento de mantenimiento periódico.',icon:'filter'},
  {name:'Pastillas de freno',category:'frenos',label:'FRENOS',description:'Componente del sistema de frenado.',icon:'brake'},
  {name:'Amortiguador',category:'suspension',label:'SUSPENSIÓN',description:'Componente para estabilidad y confort.',icon:'shock'},
  {name:'Bujía',category:'motor',label:'MOTOR',description:'Pieza del sistema de encendido.',icon:'spark'},
  {name:'Disco de freno',category:'frenos',label:'FRENOS',description:'Parte del sistema de frenado.',icon:'disc'},
  {name:'Terminal de dirección',category:'suspension',label:'SUSPENSIÓN',description:'Elemento del sistema de dirección.',icon:'joint'},
  {name:'Correa auxiliar',category:'motor',label:'MOTOR',description:'Repuesto para transmisión de accesorios.',icon:'belt'},
  {name:'Kit de embrague',category:'motor',label:'MOTOR',description:'Conjunto para transmisión manual.',icon:'gear'}
];

const productGrid = document.querySelector('#productGrid');
const filterButtons = document.querySelectorAll('.filter-button');

// Devuelve una ilustración SVG sencilla según el tipo de repuesto.
function productIllustration(type) {
  const shapes = {
    filter: '<rect x="38" y="25" width="64" height="105" rx="12"/><path d="M45 40h50M45 52h50M45 64h50M45 76h50M45 88h50M45 100h50"/>',
    brake: '<path d="M70 20a50 50 0 1 0 0 100a50 50 0 1 0 0-100z"/><circle cx="70" cy="70" r="25"/><path d="M70 20v25M70 95v25M20 70h25M95 70h25"/>',
    shock: '<path d="M45 20h50v18H45zM45 112h50v18H45zM70 38v10l-18 8 36 12-36 12 36 12-18 8v12"/>',
    spark: '<path d="M60 20h20l-5 35h20L55 125l8-48H43z"/>',
    disc: '<circle cx="70" cy="70" r="48"/><circle cx="70" cy="70" r="18"/><circle cx="70" cy="35" r="5"/><circle cx="105" cy="70" r="5"/><circle cx="70" cy="105" r="5"/><circle cx="35" cy="70" r="5"/>',
    joint: '<path d="M25 45h30v50H25zM85 45h30v50H85zM55 60h30v20H55z"/><circle cx="70" cy="70" r="12"/>',
    belt: '<path d="M35 25h70a20 20 0 0 1 0 40H35a20 20 0 0 1 0-40z"/><path d="M35 85h70a20 20 0 0 1 0 40H35a20 20 0 0 1 0-40z"/>',
    gear: '<circle cx="70" cy="70" r="45"/><circle cx="70" cy="70" r="18"/><path d="M65 15h10v18H65zM65 107h10v18H65zM15 65h18v10H15zM107 65h18v10h-18z"/>'
  };
  return `<svg viewBox="0 0 140 140" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[type] || shapes.gear}</svg>`;
}

// Construye el marcado de una tarjeta individual del catálogo.
function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-image">
        <span class="product-category">${product.label}</span>
        ${productIllustration(product.icon)}
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom"><span>Consultar referencia</span><a href="#contacto" aria-label="Consultar ${product.name}">↗</a></div>
      </div>
    </article>`;
}

// Filtra el catálogo y delega la construcción de cada tarjeta.
function renderProducts(category = 'todos') {
  const visibleProducts = category === 'todos'
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = visibleProducts.map(renderProductCard).join('');
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    renderProducts(button.dataset.filter);
  });
});

const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
renderProducts();
