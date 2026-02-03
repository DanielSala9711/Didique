// Datos de productos
let products = [];
let cart = [];

// ===================== INICIALIZACIÓN =====================
document.addEventListener('DOMContentLoaded', () => {
    setupHeroNavbarScroll();
    // Oculta la navbar al entrar y la muestra al hacer scroll
    function setupHeroNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        const hero = document.querySelector('.hero');
        if (!navbar || !hero) return;

        // Navbar comienza oculta (clase por defecto en CSS)
        let isNavbarVisible = false;

        window.addEventListener('scroll', () => {
            const heroBottom = hero.offsetHeight;
            const scrollPosition = window.scrollY;

            // Mostrar navbar cuando se ha hecho scroll más allá del hero
            if (scrollPosition > heroBottom * 0.5 && !isNavbarVisible) {
                navbar.classList.add('show');
                isNavbarVisible = true;
            } else if (scrollPosition <= heroBottom * 0.5 && isNavbarVisible) {
                navbar.classList.remove('show');
                isNavbarVisible = false;
            }
        });
    }
    checkAgeVerification();
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
    setupContactModal();
});

// ===================== MODAL DE CONTACTO =====================
function setupContactModal() {
    const contactBtnNav = document.getElementById('contact-btn-nav');
    const contactModal = document.getElementById('contact-modal');
    const contactForm = document.getElementById('contactForm');
    
    if (contactBtnNav) {
        contactBtnNav.addEventListener('click', openContactModal);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;

            // Formatear mensaje para WhatsApp
            const text = `*Nuevo Contacto DIDIQUÉ*\n\n*Nombre:* ${name}\n*Email:* ${email}\n*Mensaje:* ${message}`;
            const encodedText = encodeURIComponent(text);
            const whatsappUrl = `https://wa.me/573112814457?text=${encodedText}`;

            // Efecto visual al enviar
            const submitBtn = contactForm.querySelector('.btn-elegant-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> <span>Redirigiendo...</span>';
            submitBtn.style.pointerEvents = 'none';
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                showNotification('¡Abriendo WhatsApp para enviar tu mensaje!');
                contactForm.reset();
                
                // Restaurar botón
                submitBtn.innerHTML = originalText;
                submitBtn.style.pointerEvents = 'all';
                submitBtn.style.opacity = '1';
                
                closeContactModal();
            }, 1000);
        });
    }
}

function openContactModal() {
    const modal = document.getElementById('contact-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    if (modal) modal.classList.add('hidden');
}

// ===================== VERIFICACIÓN DE EDAD =====================
function checkAgeVerification() {
    const modal = document.getElementById('age-modal');
    if (!modal) return;

    const ageVerified = localStorage.getItem('ageVerified');
    
    // Mostrar modal si no ha sido verificada la edad
    if (!ageVerified) {
        modal.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
    }
    
    // Botón de aceptar edad
    const btnAccept = document.getElementById('btn-accept-age');
    if (btnAccept) {
        btnAccept.addEventListener('click', () => {
            localStorage.setItem('ageVerified', 'true');
            modal.classList.add('hidden');
        });
    }
    
    // Botón de rechazar edad
    const btnReject = document.getElementById('btn-reject-age');
    if (btnReject) {
        btnReject.addEventListener('click', () => {
            // Redirigir a Google
            window.location.href = 'https://www.google.com';
        });
    }
}

// ===================== CARGAR PRODUCTOS =====================
async function loadProducts() {
    try {
        // Ajustar ruta dependiendo de dónde estemos
        const isSubPage = window.location.pathname.includes('/pages/');
        const path = isSubPage ? '../data/productos.json' : 'data/productos.json';
        
        const response = await fetch(path);
        products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error cargando productos:', error);
        // Si no funciona la carga de JSON, usar datos de demostración
        products = getDefaultProducts();
        displayProducts(products);
    }
}

// Datos de demostración por si falla la carga del JSON
function getDefaultProducts() {
    return [
        {
            id: 1,
            nombre: "Aguardiente Amarillo Didiqué",
            categoria: "Aguadiente",
            precio: 45000,
            descripcion: "Aguardiente tradicional colombiano con un sabor suave y distintivo.",
            rating: 5,
            imagen: "🍷",
            origen: "Colombia",
            año: 2024,
            alcohol: "30%"
        },

        {
            id: 2,
            nombre: "Ron Didiqué Añejo",
            categoria: "Ron",
            precio: 70000,
            descripcion: "Ron envejecido de excelencia, con un profundo color ámbar que refleja sus años en barril.",
            rating: 5,
            imagen: "🍷",
            origen: "Colombia",
            año: 2024,
            alcohol: "35"
        },
        
    ];
}

// ===================== MOSTRAR PRODUCTOS =====================
function displayProducts(productsToShow) {
    const grid = document.getElementById('products-grid');
    if (!grid) return; // Si no hay grid, no hacemos nada
    
    grid.innerHTML = '';

    if (productsToShow.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No se encontraron productos</p>';
        return;
    }

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stars = '⭐'.repeat(product.rating);
    
    card.innerHTML = `
        <div class="product-image">
            ${product.imagen}
        </div>
        <div class="product-info">
            <div class="product-category">${product.categoria}</div>
            <h3 class="product-name">${product.nombre}</h3>
            <p class="product-description">${product.descripcion}</p>
            <div class="product-rating">${stars}</div>
            <div class="product-footer">
                <span class="product-price">$${product.precio}</span>
                <div class="product-actions">
                    <button class="view-btn" onclick="viewProductDetail(${product.id})">Ver</button>
                    <button onclick="addToCart(${product.id})">+</button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// ===================== FILTROS Y BÚSQUEDA =====================
// Filtrar productos por categoría
document.addEventListener('change', (e) => {
    if (e.target.classList.contains('filter-checkbox')) {
        applyFilters();
    }
});

// Filtrar por precio
document.getElementById('price-range')?.addEventListener('input', (e) => {
    document.getElementById('price-value').textContent = e.target.value;
    applyFilters();
});

// Ordenar productos
document.getElementById('sort-select')?.addEventListener('change', applyFilters);

// Buscar productos
document.getElementById('search-input')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = products.filter(p =>
        p.nombre.toLowerCase().includes(query) ||
        p.descripcion.toLowerCase().includes(query)
    );
    displayProducts(filtered);
});

function applyFilters() {
    let filtered = [...products];

    // Filtrar por categoría
    const selectedCategories = Array.from(document.querySelectorAll('.filter-checkbox:checked'))
        .map(cb => cb.value)
        .filter(val => val !== '');

    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.categoria));
    }

    // Filtrar por precio
    const maxPrice = parseFloat(document.getElementById('price-range').value);
    filtered = filtered.filter(p => p.precio <= maxPrice);

    // Ordenar
    const sortValue = document.getElementById('sort-select').value;
    filtered = sortProducts(filtered, sortValue);

    displayProducts(filtered);
}

function sortProducts(items, sortBy) {
    const sorted = [...items];
    
    switch (sortBy) {
        case 'nombre':
            sorted.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'precio-asc':
            sorted.sort((a, b) => a.precio - b.precio);
            break;
        case 'precio-desc':
            sorted.sort((a, b) => b.precio - a.precio);
            break;
        case 'nuevo':
            sorted.sort((a, b) => b.año - a.año);
            break;
    }
    
    return sorted;
}

function resetFilters() {
    document.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
    document.getElementById('price-range').value = 5000;
    document.getElementById('price-value').textContent = '5000';
    document.getElementById('sort-select').value = 'nombre';
    displayProducts(products);
}

// ===================== BÚSQUEDA =====================
function setupEventListeners() {
    document.getElementById('search-btn')?.addEventListener('click', toggleSearch);
    document.getElementById('cart-btn')?.addEventListener('click', toggleCart);
    
    // Categorías
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            const filtered = products.filter(p => p.categoria === category);
            displayProducts(filtered);
            document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function toggleSearch() {
    const searchBar = document.getElementById('search-bar');
    searchBar.classList.toggle('hidden');
    if (!searchBar.classList.contains('hidden')) {
        document.getElementById('search-input').focus();
    }
}

function closeSearch() {
    document.getElementById('search-bar').classList.add('hidden');
    document.getElementById('search-input').value = '';
}

// ===================== CARRITO =====================
function addToCart(productId) {
    // Si products está vacío (por ejemplo en una subpágina donde loadProducts falló o no ha terminado)
    // Intentamos cargar productos si no hay ninguno
    if (products.length === 0) {
        loadProducts().then(() => {
            const product = products.find(p => p.id === productId);
            if (product) executeAddToCart(product);
        });
    } else {
        const product = products.find(p => p.id === productId);
        if (product) executeAddToCart(product);
    }
}

function executeAddToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartCount();
    showNotification(`${product.nombre} agregado al carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        document.getElementById('checkout-btn').disabled = true;
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.precio * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.imagen}</div>
            <div class="cart-item-details">
                <h4>${item.nombre}</h4>
                <p>Cantidad: ${item.quantity}</p>
            </div>
            <div class="cart-item-price">
                <strong>$${itemTotal}</strong>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    document.getElementById('cart-total').textContent = '$' + total.toFixed(2);
    document.getElementById('checkout-btn').disabled = false;
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.classList.toggle('hidden');
    if (!modal.classList.contains('hidden')) {
        updateCartDisplay();
    }
}

function closeCart() {
    document.getElementById('cart-modal').classList.add('hidden');
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const stored = localStorage.getItem('cart');
    if (stored) {
        cart = JSON.parse(stored);
        updateCartCount();
    }
}

// ===================== DETALLES DEL PRODUCTO =====================
function viewProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-detail-modal');
    const content = document.getElementById('product-detail-content');

    const stars = '⭐'.repeat(product.rating);

    content.innerHTML = `
        <button class="close-btn" onclick="closeProductDetail()"><i class="fas fa-times"></i></button>
        <div class="product-detail-image">${product.imagen}</div>
        <div class="product-detail-info">
            <div class="product-category">${product.categoria}</div>
            <h2>${product.nombre}</h2>
            <div class="product-detail-rating">${stars} (${product.rating} estrellas)</div>
            <div class="product-detail-price">$${product.precio}</div>
            
            <p class="product-detail-description">
                ${product.descripcion}
            </p>

            <div class="product-detail-specs">
                <div>
                    <strong>Origen:</strong>
                    <span>${product.origen}</span>
                </div>
                <div>
                    <strong>Año:</strong>
                    <span>${product.año}</span>
                </div>
                <div>
                    <strong>Alcohol:</strong>
                    <span>${product.alcohol}</span>
                </div>
            </div>

            <div class="product-detail-quantity">
                <label>Cantidad:</label>
                <button class="quantity-btn" onclick="decreaseQuantity()">-</button>
                <input type="number" class="quantity-input" id="quantity-input" value="1" min="1">
                <button class="quantity-btn" onclick="increaseQuantity()">+</button>
            </div>

            <div class="product-detail-actions">
                <button class="btn btn-primary" onclick="addToCartFromDetail(${product.id})">
                    Agregar al Carrito
                </button>
                <button class="btn btn-secondary" onclick="closeProductDetail()">
                    Cerrar
                </button>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
}

function closeProductDetail() {
    document.getElementById('product-detail-modal').classList.add('hidden');
}

function increaseQuantity() {
    const input = document.getElementById('quantity-input');
    input.value = parseInt(input.value) + 1;
}

function decreaseQuantity() {
    const input = document.getElementById('quantity-input');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCartFromDetail(productId) {
    const quantity = parseInt(document.getElementById('quantity-input').value);
    const product = products.find(p => p.id === productId);
    
    for (let i = 0; i < quantity; i++) {
        addToCart(productId);
    }
    
    closeProductDetail();
}

// ===================== CHECKOUT (PEDIDO POR WHATSAPP) =====================
function checkout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
    
    // Crear resumen detallado para el mensaje
    let message = `*Nuevo Pedido DIDIQUÉ*\n\n`;
    message += `Hola, me gustaría realizar el siguiente pedido:\n\n`;
    
    cart.forEach(item => {
        message += `• *${item.nombre}*\n`;
        message += `  Cantidad: ${item.quantity}\n`;
        message += `  Subtotal: $${(item.precio * item.quantity).toLocaleString()}\n\n`;
    });
    
    message += `*TOTAL A PAGAR: $${total.toLocaleString()}*\n\n`;
    message += `_Por favor, confírmenme la disponibilidad y medios de pago._`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/573112814457?text=${encodedText}`;

    showNotification('Generando resumen y conectando con WhatsApp...');

    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        
        // Opcional: Limpiar carrito después de enviar (descomentar si se desea)
        /*
        cart = [];
        saveCartToStorage();
        updateCartCount();
        closeCart();
        */
    }, 1000);
}

// ===================== SCROLL =====================
function scrollToProductos() {
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
}

// Monitorear scroll para navbar
window.addEventListener('scroll', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = ['home', 'productos', 'contacto'];
    
    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            const rect = element.getBoundingClientRect();
            const link = document.querySelector(`a[href="#${section}"]`);
            if (link) {
                if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        }
    });
});

// ===================== NOTIFICACIONES =====================
function showNotification(message) {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===================== FUNCIONES DE NAVEGACIÓN =====================
// Actualizar contador del carrito en las páginas de producto
document.addEventListener('DOMContentLoaded', () => {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const savedCart = localStorage.getItem('cart');
        const cartItems = savedCart ? JSON.parse(savedCart) : [];
        cartCountElement.textContent = cartItems.length;
    }

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
});

// Función para cerrar menú cuando se hace click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// ===================== INTERACTIVIDAD DE TÍTULOS =====================
// Hacer que todos los títulos sean interactivos
function initializeInteractiveTitles() {
    const titles = document.querySelectorAll('h1, h2, h3');
    
    titles.forEach((title) => {
        title.classList.add('interactive-title');
        
        // Generar efecto aleatorio para cada título
        const effects = ['glow-effect', 'rainbow-effect', 'wiggle-effect'];
        const randomEffect = effects[Math.floor(Math.random() * effects.length)];
        
        // Aplicar efecto glow a los h1 principalmente
        if (title.tagName === 'H1') {
            title.classList.add('glow-effect');
        } else {
            title.classList.add(randomEffect);
        }
        
        // Eventos interactivos
        title.addEventListener('mouseenter', () => {
            title.style.transform = 'scale(1.05)';
        });
        
        title.addEventListener('mouseleave', () => {
            title.style.transform = 'scale(1)';
        });
        
        // Click para cambiar color dinámicamente
        title.addEventListener('click', () => {
            const colors = ['var(--brand-brown)', 'var(--brand-gold)', 'var(--brand-orange)', 'var(--brand-green)'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            title.style.color = randomColor;
            
            // Efecto visual al click
            title.style.animation = 'scale-pop 0.5s ease-in-out';
            setTimeout(() => {
                title.style.animation = '';
            }, 500);
        });
    });
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initializeInteractiveTitles();
});

// Observar cambios en el DOM para títulos dinámicos
const observer = new MutationObserver(() => {
    const newTitles = document.querySelectorAll('h1:not(.interactive-title), h2:not(.interactive-title), h3:not(.interactive-title)');
    newTitles.forEach(title => {
        if (!title.classList.contains('interactive-title')) {
            title.classList.add('interactive-title');
        }
    });
});

observer.observe(document.body, { 
    childList: true, 
    subtree: true 
});

// ===================== PRODUCT DETAIL PAGES HELPERS =====================
// Unified logic for product detail pages (static HTML pages)
function increaseQtyDetail() {
    const input = document.getElementById('qty-input-detail') || document.getElementById('qty-input');
    if (input) input.value = parseInt(input.value) + 1;
}

function decreaseQtyDetail() {
    const input = document.getElementById('qty-input-detail') || document.getElementById('qty-input');
    if (input && parseInt(input.value) > 1) input.value = parseInt(input.value) - 1;
}

// Alias for compatibility if needed, or update HTML to use *QtyDetail
const increaseQty = increaseQtyDetail;
const decreaseQty = decreaseQtyDetail;

function addToCartDetail(id, name, price) {
    // name and price are not used by addToCart(id), but kept for signature compatibility if needed
    // addToCart(id) uses the products array in app.js
    // We assume the product ID in HTML matches the ID in products.json/app.js
    
    const input = document.getElementById('qty-input-detail') || document.getElementById('qty-input');
    const qty = input ? parseInt(input.value) : 1;
    
    // Check if addToCart exists (it should)
    if (typeof addToCart === 'function') {
        for(let i=0; i<qty; i++) {
            addToCart(id);
        }
    } else {
        console.error("addToCart function not found");
    }
}

// ===================== PRODUCT GALLERY (LICOR CAFE) =====================
function changeImage(element) {
    document.querySelectorAll('.thumb').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
    // Note: The HTML seems to have just emoji, so no actual image src change logic is visible in the provided snippet.
    // It might just be visual selection.
}
