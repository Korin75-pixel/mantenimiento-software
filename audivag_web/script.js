
// ============================================================
// AUDIVAG | Sitio web académico demostrativo
// Funcionalidades: catálogo, filtros y navegación responsive.
// Los productos son datos ilustrativos, no inventario real.
// ============================================================

// 1. Datos ilustrativos del catálogo
const products = [
  {
    name: 'Filtro de aceite',
    category: 'motor',
    label: 'MOTOR',
    description: 'Elemento de mantenimiento periódico.',
    icon: 'filter'
  },
  {
    name: 'Pastillas de freno',
    category: 'frenos',
    label: 'FRENOS',
    description: 'Componente del sistema de frenado.',
    icon: 'brake'
  },
  {
    name: 'Amortiguador',
    category: 'suspension',
    label: 'SUSPENSIÓN',
    description: 'Componente para estabilidad y confort.',
    icon: 'shock'
  },
  {
    name: 'Bujía',
    category: 'motor',
    label: 'MOTOR',
    description: 'Pieza del sistema de encendido.',
    icon: 'spark'
  },
  {
    name: 'Disco de freno',
    category: 'frenos',
    label: 'FRENOS',
    description: 'Parte del sistema de frenado.',
    icon: 'disc'
  },
  {
    name: 'Terminal de dirección',
    category: 'suspension',
    label: 'SUSPENSIÓN',
    description: 'Elemento del sistema de dirección.',
    icon: 'joint'
  },
  {
    name: 'Correa auxiliar',
    category: 'motor',
    label: 'MOTOR',
    description: 'Repuesto para transmisión de accesorios.',
    icon: 'belt'
  },
  {
    name: 'Kit de embrague',
    category: 'motor',
    label: 'MOTOR',
    description: 'Conjunto para transmisión manual.',
    icon: 'gear'
  }
];

// 2. Referencias a los elementos del documento
const productGrid = document.querySelector('#productGrid');
const filterButtons = document.querySelectorAll('.filter-button');
const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
const yearElement = document.querySelector('#year');

// 3. Ilustraciones SVG de los productos
function productIllustration(type) {
  const shapes = {
    filter: `
      <rect x="38" y="25" width="64" height="105" rx="12"/>
      <path d="M45 40h50M45 52h50M45 64h50M45 76h50M45 88h50M45 100h50"/>
    `,
    brake: `
      <circle cx="70" cy="70" r="50"/>
      <circle cx="70" cy="70" r="25"/>
      <path d="M70 20v25M70 95v25M20 70h25M95 70h25"/>
    `,
    shock: `
      <path d="M45 20h50v18H45zM45 112h50v18H45z
      M70 38v10l-18 8 36 12-36 12 36 12-18 8v12"/>
    `,
    spark: `
      <path d="M60 20h20l-5 35h20L55 125l8-48H43z"/>
    `,
    disc: `
      <circle cx="70" cy="70" r="48"/>
      <circle cx="70" cy="70" r="18"/>
      <circle cx="70" cy="35" r="5"/>
      <circle cx="105" cy="70" r="5"/>
      <circle cx="70" cy="105" r="5"/>
      <circle cx="35" cy="70" r="5"/>
    `,
    joint: `
      <path d="M25 45h30v50H25zM85 45h30v50H85zM55 60h30v20H55z"/>
      <circle cx="70" cy="70" r="12"/>
    `,
    belt: `
      <path d="M35 25h70a20 20 0 0 1 0 40H35a20 20 0 0 1 0-40z"/>
      <path d="M35 85h70a20 20 0 0 1 0 40H35a20 20 0 0 1 0-40z"/>
    `,
    gear: `
      <circle cx="70" cy="70" r="45"/>
      <circle cx="70" cy="70" r="18"/>
      <path d="M65 15h10v18H65zM65 107h10v18H65z
      M15 65h18v10H15zM107 65h18v10h-18z"/>
    `
  };

  const illustration = shapes[type] || shapes.gear;

  return `
    <svg
      viewBox="0 0 140 140"
      fill="none"
      stroke="currentColor"
      stroke-width="5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false">
      ${illustration}
    </svg>
  `;
}

// 4. Renderizado del catálogo
function renderProducts(category = 'todos') {
  if (!productGrid) return;

  const validCategories = [
    'todos',
    'motor',
    'frenos',
    'suspension'
  ];

  const selectedCategory = validCategories.includes(category)
    ? category
    : 'todos';

  const visibleProducts = selectedCategory === 'todos'
    ? products
    : products.filter(
        product => product.category === selectedCategory
      );

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-category">${product.label}</span>
        ${productIllustration(product.icon)}
      </div>

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="product-bottom">
          <span>Consultar referencia</span>
          <a
            href="#contacto"
            aria-label="Consultar ${product.name}">
            ↗
          </a>
        </div>
      </div>
    </article>
  `).join('');

  // Informa a tecnologías de asistencia del resultado del filtro.
  productGrid.setAttribute(
    'aria-label',
    `Catálogo de productos. ${visibleProducts.length} resultados.`
  );
}

// 5. Funcionamiento de los filtros
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedFilter = button.dataset.filter || 'todos';

    filterButtons.forEach(item => {
      const isSelected = item === button;

      item.classList.toggle('active', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });

    renderProducts(selectedFilter);
  });
});

// 6. Control de navegación responsive
function setMenuOpen(open) {
  if (!menuToggle || !mainNav) return;

  mainNav.classList.toggle('open', open);

  menuToggle.setAttribute(
    'aria-expanded',
    String(open)
  );

  menuToggle.setAttribute(
    'aria-label',
    open ? 'Cerrar menú' : 'Abrir menú'
  );
}

if (menuToggle && mainNav) {

  // Abrir y cerrar el menú desde el botón.
  menuToggle.addEventListener('click', () => {
    const isOpen =
      menuToggle.getAttribute('aria-expanded') === 'true';

    setMenuOpen(!isOpen);
  });

  // Cerrar el menú al seleccionar una sección.
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  // Cerrar el menú con la tecla Escape.
  document.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      mainNav.classList.contains('open')
    ) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Cerrar el menú al hacer clic fuera de él.
  document.addEventListener('click', event => {
    const clickedOutside =
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target);

    if (
      mainNav.classList.contains('open') &&
      clickedOutside
    ) {
      setMenuOpen(false);
    }
  });
}

// 7. Actualización automática del año del pie de página
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 8. Inicialización del catálogo
renderProducts();
