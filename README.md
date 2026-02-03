# 🍷 DIDIQUÉ - Tienda Virtual de Licores Premium

Plantilla profesional de tienda virtual de licores con diseño moderno, responsivo y totalmente funcional. Inspirada en la marca DIDIQUÉ.

## 📁 Estructura del Proyecto

```
Pagina/
├── index.html                 # Página principal con catálogo
├── css/
│   └── styles.css            # Estilos completos (1300+ líneas)
├── js/
│   └── app.js                # Funcionalidad JavaScript
├── data/
│   └── productos.json        # Base de datos de productos
├── images/                   # Carpeta para imágenes
├── pages/
│   ├── nosotros.html         # Página "Nosotros" con historia de marca
│   ├── producto-vino.html    # Detalle: Vino Tinto Cabernet Sauvignon
│   ├── producto-whisky.html  # Detalle: Whisky Glenmorangie
│   └── producto-champagne.html # Detalle: Champagne Brut Réserve
└── README.md                 # Este archivo
```

## 🎨 Características Principales

### ✨ Diseño Premium
- **Diseño Responsivo**: Compatible con móvil, tablet y desktop
- **Paleta de Colores Elegante**: Rojo vino (#8b0000) y dorado (#d4af37)
- **Tipografía Profesional**: Fuentes modernas y legibles
- **Iconografía**: Font Awesome 6.0 integrado
- **Animaciones Suaves**: Transiciones y hover effects

### 📄 Páginas Incluidas

1. **Página Principal (index.html)**
   - Hero section moderno
   - Sección de categorías
   - Catálogo de 3 productos destacados
   - Filtros de búsqueda y ordenamiento
   - Sección de contacto completa
   - Footer con información

2. **Página Nosotros (pages/nosotros.html)**
   - Historia de la marca
   - Sección Misión y Visión
   - Nuestros Valores (4 valores principales)
   - Enlaces a redes sociales (Instagram, Facebook, WhatsApp)
   - Inspirada en la comunidad de DIDIQUÉ

3. **Páginas de Productos Individuales**
   - **Vino Tinto Cabernet Sauvignon** (producto-vino.html)
   - **Whisky Glenmorangie** (producto-whisky.html)
   - **Champagne Brut Réserve** (producto-champagne.html)
   
   Cada página incluye:
   - Imágenes interactivas del producto
   - Información técnica (origen, año, alcohol, volumen)
   - Descripción detallada
   - Notas de cata (color, aroma, sabor, cuerpo/final)
   - Sistema de calificaciones
   - Selector de cantidad
   - Productos relacionados
   - Información de envío, garantía y devoluciones

### 🛒 Funcionalidades

- Navegación fluida entre páginas
- Sistema de carrito de compras
- Búsqueda de productos
- Filtros por categoría y rango de precio
- Ordenamiento (nombre, precio, fecha)
- Modales interactivos
- Formulario de contacto
- Información completa de productos

## 🚀 Cómo Usar

### Instalación
1. Descargar el proyecto
2. Abrir `index.html` en un navegador web
3. No requiere instalación adicional (HTML, CSS, JS puro)

### Navegación
- **Desde Index**: Click en "Ver Detalle" para ir a página del producto
- **Desde Producto**: Click en productos relacionados o enlace "Productos"
- **Desde Nosotros**: Accesible desde el menú principal

## 📊 Productos Actuales

### 1. 🍷 Vino Tinto Cabernet Sauvignon
- **Precio**: $450
- **Origen**: España
- **Año**: 2018
- **Alcohol**: 14%
- **Rating**: ⭐⭐⭐⭐⭐ (127 reseñas)
- **Página**: `pages/producto-vino.html`
- **Descripción**: Vino de excelente calidad con notas de cereza y especias

### 2. 🥃 Whisky Glenmorangie
- **Precio**: $1,200
- **Origen**: Escocia
- **Año**: 2010
- **Alcohol**: 40%
- **Rating**: ⭐⭐⭐⭐⭐ (156 reseñas)
- **Página**: `pages/producto-whisky.html`
- **Descripción**: Whisky escocés premium, suave y aromático con notas de vainilla

### 3. 🍾 Champagne Brut Réserve
- **Precio**: $800
- **Origen**: Francia
- **Año**: 2019
- **Alcohol**: 12%
- **Rating**: ⭐⭐⭐⭐½ (94 reseñas)
- **Página**: `pages/producto-champagne.html`
- **Descripción**: Champagne francés perfecto para celebraciones

## 🛠️ Personalización

### Cambiar Información de la Marca

**En `index.html` y todas las páginas:**
```html
<!-- Cambiar nombre en navegación -->
<span>DIDIQUÉ</span>  <!-- Cambiar este texto -->
```

**En `pages/nosotros.html`:**
- Actualizar historia de la marca
- Modificar misión y visión
- Cambiar valores de la empresa
- Actualizar URLs de redes sociales

### Cambiar Colores

Editar en `css/styles.css`:
```css
:root {
    --primary-color: #8b0000;      /* Rojo vino */
    --secondary-color: #d4af37;    /* Dorado */
    --dark-color: #1a1a1a;         /* Oscuro */
    --light-color: #f5f5f5;        /* Claro */
}
```

### Actualizar Información de Contacto

**En `index.html`:**
```html
<!-- Sección de Contacto -->
<p>+1 (555) 123-4567</p>
<p>info@licoresdidique.com</p>
```

**En `pages/nosotros.html`:**
```html
<p>Teléfono: +1 (555) 123-4567</p>
<p>Email: info@licoresdidique.com</p>
```

### Cambiar Redes Sociales

En `pages/nosotros.html`:
```html
<a href="https://www.instagram.com/licoresdidique/" target="_blank">
    <i class="fab fa-instagram"></i> Instagram
</a>
```

## 📱 Responsive Design

- **Desktop (1200px+)**: Diseño completo con 2-3 columnas
- **Tablet (768px-1199px)**: Layout ajustado a 2 columnas
- **Móvil (<768px)**: Layout de 1 columna, optimizado para toque

## 🔧 Tecnologías Utilizadas

- **HTML5**: Estructura semántica moderna
- **CSS3**: 
  - Variables CSS personalizadas
  - CSS Grid y Flexbox
  - Media queries responsivas
  - Transiciones y animaciones
- **JavaScript ES6**: 
  - Manipulación del DOM
  - Event listeners
  - LocalStorage para carrito
- **Font Awesome 6.0**: Iconografía profesional
- **JSON**: Base de datos de productos

## 📋 Archivo productos.json

Estructura de datos:
```json
{
    "id": 1,
    "nombre": "Vino Tinto Cabernet Sauvignon",
    "categoria": "vinos",
    "precio": 450,
    "descripcion": "Descripción corta del producto",
    "rating": 5,
    "imagen": "🍷",
    "origen": "España",
    "año": 2018,
    "alcohol": "14%"
}
```

### Categorías Disponibles
- `vinos` - Vinos tinto, blanco, rosado
- `whisky` - Whiskies escoceses e internacionales
- `licores` - Licores y destilados variados
- `champagne` - Champagnes y vinos espumantes

## ⚠️ Aviso Legal

Todas las páginas incluyen aviso de venta solo para mayores de edad.

## 🚀 Mejoras Futuras Recomendadas

- ✅ Carrito de compras funcional
- ✅ Integración con base de datos real
- ✅ Sistema de pagos (Stripe, PayPal)
- ✅ Más productos y categorías
- ✅ Sistema de usuarios y cuentas
- ✅ Comentarios y reseñas de clientes
- ✅ Blog sobre licores y maridajes
- ✅ Galería de fotos real
- ✅ Integración con redes sociales
- ✅ Sistema de cupones y promociones

## 📧 Información de Contacto (Plantilla)

- **Email**: info@licoresdidique.com
- **Teléfono**: +1 (555) 123-4567
- **Dirección**: Calle Principal 123, Ciudad, País
- **Instagram**: @licoresdidique
- **Facebook**: Licores DIDIQUÉ
- **WhatsApp**: +1 (555) 123-4567

## 📄 Licencia

Proyecto de uso libre para fines comerciales y personales.

---

**Desarrollado para DIDIQUÉ - Licores Premium**
*Pasión, Tradición y Calidad en cada botella* 🍾

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional pero recomendado)

### Pasos para ejecutar

1. **Opción A: Usar un servidor local (Recomendado)**
   ```bash
   # Con Python 3
   python -m http.server 8000
   
   # Con Python 2
   python -m SimpleHTTPServer 8000
   
   # Con Node.js (si tienes http-server instalado)
   http-server
   ```
   Luego abre: `http://localhost:8000`

2. **Opción B: Abrir directamente**
   - Haz doble clic en `index.html`
   - Nota: Algunas funciones pueden no funcionar correctamente sin servidor

## Funcionalidades Detalladas

### 🏠 Página Principal
- Hero section con propuesta de valor
- Grid de categorías interactivas
- Navegación sticky

### 🔍 Búsqueda y Filtros
- Búsqueda por nombre y descripción
- Filtros por categoría
- Rango de precios ajustable
- Ordenamiento múltiple

### 🛒 Carrito de Compras
- Agregar/eliminar productos
- Visualización completa del carrito
- Resumen de precios
- Persistencia en localStorage
- Contador dinámico

### 📦 Detalles del Producto
- Modal con información detallada
- Especificaciones (origen, año, alcohol)
- Calificaciones con estrellas
- Selector de cantidad

### 📞 Contacto
- Formulario de contacto
- Información de ubicación
- Enlaces a redes sociales
- Footer completo

## Personalización

### Cambiar Colores
Edita las variables CSS en `css/styles.css`:
```css
:root {
    --primary-color: #8b0000;      /* Rojo principal */
    --secondary-color: #d4af37;    /* Dorado */
    --dark-color: #1a1a1a;         /* Negro */
    --light-color: #f5f5f5;        /* Gris claro */
}
```

### Agregar Productos
Añade nuevos productos en `data/productos.json`:
```json
{
    "id": 13,
    "nombre": "Nuevo Licor",
    "categoria": "licores",
    "precio": 500,
    "descripcion": "Descripción del producto",
    "rating": 5,
    "imagen": "🍾",
    "origen": "País",
    "año": 2023,
    "alcohol": "35%"
}
```

### Cambiar Nombre de la Tienda
- HTML: Busca "LicoresPremium" y reemplaza
- CSS: Actualiza los colores si lo deseas
- Logo: Cambia el emoji en la barra de navegación

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo con Grid y Flexbox
- **JavaScript ES6**: Lógica interactiva
- **Font Awesome**: Iconografía
- **LocalStorage API**: Persistencia de datos

## Navegadores Soportados

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Características Futuras

- [ ] Integración con pasarela de pago
- [ ] Sistema de usuarios y autenticación
- [ ] Historial de compras
- [ ] Wishlist/favoritos
- [ ] Reseñas y calificaciones
- [ ] Múltiples idiomas
- [ ] Dashboard administrativo
- [ ] Sistema de notificaciones

## Notas Importantes

⚠️ **Este es un sitio de demostración**
- El checkout no procesa pagos reales
- Los datos se guardan solo en el navegador
- Los productos mostrados son de ejemplo

✅ **Para producción:**
- Implementar backend con base de datos
- Agregar sistema de autenticación
- Integrar pasarela de pago (Stripe, PayPal)
- Configurar SSL/HTTPS
- Optimizar imágenes
- Implementar CDN

## Licencia

Este proyecto es de código abierto y puede ser utilizado libremente para propósitos educativos y comerciales.

## Autor

Plantilla creada para LicoresPremium - Enero 2026

## Soporte

Para soporte o sugerencias, contacta a: info@licoresperson.com

---

**¡Disfruta de tu tienda virtual de licores!** 🍷🥃🍾
