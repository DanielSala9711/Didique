# 📖 Guía Rápida de Referencia - Identidad de Marca DIDIQUÉ

## 🎨 Paleta de Colores - Códigos Rápidos

```
MARRÓN PRIMARIO        #4B2E05  ← Textos, bordes principales
VERDE ACENTOS          #6D8B74  ← Decoraciones, líneas
CREMA FONDO            #FDF3E7  ← Fondos, contraste suave
DORADO BOTONES         #E6A043  ← CTAs, destacados
NARANJA SECUNDARIO     #D46A3D  ← Hover, acentos
```

---

## 🔤 Tipografía

### Cómo Agregar Aboreto a una Página

```html
<!-- En el <head> -->
<link href="https://fonts.googleapis.com/css2?family=Aboreto&display=swap" rel="stylesheet">

<!-- En CSS o <style> -->
<style>
    h1, h2, h3 {
        font-family: 'Aboreto', cursive;
    }
</style>
```

### Así se Ve en Diferentes Tamaños

```
h1: Bienvenido a DIDIQUÉ        ← Aboreto, 2.5em
h2: Nueva Paleta de Colores     ← Aboreto, 2em
h3: Glow Effect                 ← Aboreto, 1.5em
p:  Párrafo normal              ← Sistema, 1em
```

---

## ✨ Efectos - Copiar y Pegar

### Efecto Glow (Brillo Dorado)

```css
/* CSS */
@keyframes glow {
    0%, 100% { text-shadow: 0 0 5px rgba(230, 160, 67, 0.3); }
    50% { text-shadow: 0 0 20px rgba(230, 160, 67, 0.8), 
                       0 0 30px rgba(212, 106, 61, 0.6); }
}

h1 {
    animation: glow 2s ease-in-out infinite;
}
```

### Efecto Arcoíris (Rainbow)

```css
@keyframes rainbow-rotate {
    0% { color: #4B2E05; }
    25% { color: #E6A043; }
    50% { color: #D46A3D; }
    75% { color: #6D8B74; }
    100% { color: #4B2E05; }
}

h2 {
    animation: rainbow-rotate 3s linear infinite;
}
```

### Efecto Meneo (Wiggle)

```css
@keyframes wiggle {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-2deg); }
    75% { transform: rotate(2deg); }
}

h3:hover {
    animation: wiggle 0.5s ease-in-out;
}
```

### Efecto Pop al Click

```css
@keyframes scale-pop {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

/* JavaScript */
element.addEventListener('click', () => {
    element.style.animation = 'scale-pop 0.5s ease-in-out';
});
```

---

## 🖱️ Interactividad JavaScript

### Hacer un Título Interactivo

```javascript
// HTML
<h1 id="mi-titulo">Mi Título</h1>

// JavaScript
const titulo = document.getElementById('mi-titulo');

// Cambiar color al click
titulo.addEventListener('click', () => {
    const colores = ['#4B2E05', '#E6A043', '#D46A3D', '#6D8B74'];
    titulo.style.color = colores[Math.floor(Math.random() * colores.length)];
    titulo.style.animation = 'scale-pop 0.5s ease-in-out';
});

// Escalar al hover
titulo.addEventListener('mouseenter', () => {
    titulo.style.transform = 'scale(1.05)';
});

titulo.addEventListener('mouseleave', () => {
    titulo.style.transform = 'scale(1)';
});
```

### Aplicar a Todos los Títulos (Auto)

```javascript
// Este código ya está en app.js
function initializeInteractiveTitles() {
    const titles = document.querySelectorAll('h1, h2, h3');
    
    titles.forEach((title) => {
        // Agregar clase interactiva
        title.classList.add('interactive-title');
        
        // Aplicar efectos
        if (title.tagName === 'H1') {
            title.classList.add('glow-effect');
        } else {
            const effects = ['glow-effect', 'rainbow-effect', 'wiggle-effect'];
            title.classList.add(effects[Math.floor(Math.random() * effects.length)]);
        }
        
        // Listeners del ratón
        title.addEventListener('mouseenter', () => {
            title.style.transform = 'scale(1.05)';
        });
        
        title.addEventListener('mouseleave', () => {
            title.style.transform = 'scale(1)';
        });
        
        // Click para cambiar color
        title.addEventListener('click', () => {
            const colors = ['#4B2E05', '#E6A043', '#D46A3D', '#6D8B74'];
            title.style.color = colors[Math.floor(Math.random() * colors.length)];
        });
    });
}

// Ejecutar cuando esté listo el DOM
document.addEventListener('DOMContentLoaded', initializeInteractiveTitles);
```

---

## 🎨 Ejemplos de Uso en HTML

### Ejemplo 1: Página Simple

```html
<!DOCTYPE html>
<html>
<head>
    <link href="https://fonts.googleapis.com/css2?family=Aboreto&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <h1>Bienvenido a DIDIQUÉ</h1>
    <h2>Nuestros Productos</h2>
    <p>Texto normal sin estilos especiales.</p>
    
    <script src="js/app.js"></script>
</body>
</html>
```

### Ejemplo 2: Con Colores Personalizados

```html
<style>
    .titulo-especial {
        color: #E6A043;
        font-family: 'Aboreto', cursive;
        font-size: 2.5em;
        text-shadow: 0 4px 8px rgba(75, 46, 5, 0.2);
    }
</style>

<h1 class="titulo-especial">¡Oferta Especial!</h1>
```

### Ejemplo 3: Botón con Colores de Marca

```html
<style>
    .btn-marca {
        background-color: #E6A043;
        color: white;
        border: 2px solid #D46A3D;
        padding: 12px 24px;
        border-radius: 6px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .btn-marca:hover {
        background-color: #D46A3D;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(230, 160, 67, 0.3);
    }
</style>

<button class="btn-marca">Comprar Ahora</button>
```

---

## 📋 Checklist para Nuevas Páginas

```
□ Agregar Google Fonts en <head>
□ Importar css/styles.css
□ Usar colores de variables CSS (--brand-*)
□ Aplicar Aboreto a todos los h1, h2, h3
□ Incluir js/app.js al final del <body>
□ Probar en navegador
□ Verificar responsividad
□ Validar accesibilidad
```

---

## 🔍 Variables CSS Disponibles

Usa estos nombres en tu CSS:

```css
--brand-brown: #4B2E05;      /* Color primario */
--brand-green: #6D8B74;      /* Acentos verdes */
--brand-cream: #FDF3E7;      /* Fondos claros */
--brand-gold: #E6A043;       /* Botones y destacados */
--brand-orange: #D46A3D;     /* Acentos naranja */

--primary-color: #4B2E05;    /* Alias para brown */
--secondary-color: #E6A043;  /* Alias para gold */
--light-color: #FDF3E7;      /* Alias para cream */
--dark-color: #4B2E05;       /* Alias para brown */
```

**Uso en CSS:**

```css
h1 {
    color: var(--brand-brown);
    background: var(--brand-cream);
}

button {
    background-color: var(--brand-gold);
    border-color: var(--brand-orange);
}
```

---

## 🚨 Errores Comunes y Soluciones

| Problema | Causa | Solución |
|----------|-------|----------|
| Títulos no tienen Aboreto | Falta link de Google Fonts | Agregar `<link>` a Google Fonts |
| Colores no funcionan | Rutas incorrectas en CSS | Verificar que `css/styles.css` se importa |
| Animaciones no funcionan | JS no se carga | Verificar que `js/app.js` está en `<script>` |
| Responsive roto | Falta viewport meta | Agregar `<meta name="viewport">` |

---

## 📞 Referencia Rápida de Colores

### Para Copiar y Pegar

```
Marrón:  #4B2E05
Verde:   #6D8B74
Crema:   #FDF3E7
Dorado:  #E6A043
Naranja: #D46A3D
```

### En RGB

```
rgb(75, 46, 5)      ← Marrón
rgb(109, 139, 116)  ← Verde
rgb(253, 243, 231)  ← Crema
rgb(230, 160, 67)   ← Dorado
rgb(212, 106, 61)   ← Naranja
```

---

## ✅ Verificación Final

Después de implementar, verifica:

- [ ] Los títulos tienen la fuente Aboreto
- [ ] Los colores son los correctos
- [ ] Las animaciones son fluidas
- [ ] Los títulos responden al click
- [ ] Los títulos se escalan al hover
- [ ] Funciona en móvil
- [ ] No hay errores en consola

---

**¿Preguntas o necesitas más ayuda?**  
Revisa los archivos completos:
- `CAMBIOS_IDENTIDAD_MARCA.md` - Detalles técnicos
- `DEMO_IDENTIDAD_MARCA.html` - Ejemplos visuales
- Código fuente en `css/styles.css` y `js/app.js`
