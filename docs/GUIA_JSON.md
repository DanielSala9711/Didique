# Guía de Estructura JSON para Productos

Este documento explica cómo estructurar y agregar productos a `data/productos.json`

## Estructura Básica del JSON

```json
[
  {
    "id": 1,
    "nombre": "Vino Tinto Cabernet Sauvignon",
    "categoria": "vinos",
    "precio": 450,
    "descripcion": "Descripción corta para el listado",
    "descripcion_larga": "Descripción detallada para la página de producto",
    "rating": 5,
    "reviews": 127,
    "imagen": "🍷",
    "origen": "España",
    "región": "La Rioja",
    "año": 2018,
    "alcohol": "14%",
    "volumen": "750ml",
    "notas_cata": {
      "color": "Rojo rubí intenso",
      "aroma": "Cereza, ciruela y especias",
      "sabor": "Suave, equilibrado y persistente",
      "cuerpo": "Medio a pleno"
    },
    "maridaje": ["Carnes rojas", "Quesos fuertes", "Pastas"],
    "temperatura_servida": "16-18°C",
    "disponibilidad": true,
    "stock": 25
  }
]
```

## Explicación de Cada Campo

### Campos Obligatorios

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | número | ID único del producto | 1, 2, 3... |
| `nombre` | string | Nombre del producto | "Vino Tinto Cabernet Sauvignon" |
| `categoria` | string | Categoría del producto | "vinos", "whisky", "champagne", "licores" |
| `precio` | número | Precio en dólares | 450 |
| `descripcion` | string | Descripción corta (30-50 caracteres) | "Vino tinto de excelente calidad..." |
| `rating` | número | Calificación 1-5 | 5 |
| `imagen` | string | Emoji representativo | "🍷" |
| `origen` | string | País de origen | "España" |
| `año` | número | Año de cosecha/producción | 2018 |
| `alcohol` | string | Contenido alcohólico | "14%" |

### Campos Opcionales Recomendados

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `region` | string | Región específica | "La Rioja", "Highlands" |
| `volumen` | string | Tamaño de la botella | "750ml" |
| `reviews` | número | Cantidad de reseñas | 127 |
| `disponibilidad` | boolean | Si está disponible | true/false |
| `stock` | número | Cantidad en stock | 25 |
| `notas_cata` | objeto | Detalles de cata | Ver abajo |
| `maridaje` | array | Alimentos que van bien | ["Carnes", "Quesos"] |
| `temperatura_servida` | string | Temp. de servicio | "16-18°C" |

## Ejemplo Completo de 3 Productos

```json
[
  {
    "id": 1,
    "nombre": "Vino Tinto Cabernet Sauvignon",
    "categoria": "vinos",
    "precio": 450,
    "descripcion": "Vino tinto de excelente calidad con notas de cereza y especias",
    "descripcion_larga": "Descubre la elegancia del Vino Tinto Cabernet Sauvignon español. Este vino premium de excelente calidad presenta notas distintivas de cereza madura y especias, con un final prolongado que deja un sabor memorable.",
    "rating": 5,
    "reviews": 127,
    "imagen": "🍷",
    "origen": "España",
    "región": "La Rioja",
    "año": 2018,
    "alcohol": "14%",
    "volumen": "750ml",
    "notas_cata": {
      "color": "Rojo rubí intenso",
      "aroma": "Cereza, ciruela y especias",
      "sabor": "Suave, equilibrado y persistente",
      "cuerpo": "Medio a pleno"
    },
    "maridaje": ["Carnes rojas", "Quesos fuertes", "Pastas italianas"],
    "temperatura_servida": "16-18°C",
    "disponibilidad": true,
    "stock": 25
  },
  {
    "id": 2,
    "nombre": "Whisky Glenmorangie",
    "categoria": "whisky",
    "precio": 1200,
    "descripcion": "Whisky escocés premium, suave y aromático con notas de vainilla",
    "descripcion_larga": "Whisky escocés premium de Glenmorangie, una destilería legendaria de más de 200 años. Este whisky de singular carácter es suave, aromático y complejo, con notas distintivas de vainilla, miel y flores silvestres.",
    "rating": 5,
    "reviews": 156,
    "imagen": "🥃",
    "origen": "Escocia",
    "región": "Highlands",
    "año": 2010,
    "alcohol": "40%",
    "volumen": "750ml",
    "notas_cata": {
      "color": "Ámbar dorado claro",
      "aroma": "Vainilla, miel, cítricos y flores",
      "sabor": "Suave, dulce con notas de vainilla y miel",
      "cuerpo": "Cuerpo medio"
    },
    "maridaje": ["Quesos artesanales", "Chocolates oscuros", "Puros"],
    "temperatura_servida": "15-20°C",
    "disponibilidad": true,
    "stock": 15
  },
  {
    "id": 3,
    "nombre": "Champagne Brut Réserve",
    "categoria": "champagne",
    "precio": 800,
    "descripcion": "Champagne francés de la región de Champagne, perfecto para celebraciones",
    "descripcion_larga": "Disfruta de la elegancia del verdadero Champagne francés de la región de Champagne. Este espumante de calidad superior es perfecto para celebraciones, brindis especiales y momentos inolvidables.",
    "rating": 4,
    "reviews": 94,
    "imagen": "🍾",
    "origen": "Francia",
    "región": "Champagne",
    "año": 2019,
    "alcohol": "12%",
    "volumen": "750ml",
    "notas_cata": {
      "color": "Dorado pálido brillante",
      "aroma": "Frutas blancas, brioche y levadura",
      "sabor": "Fresco, elegante con toque mineral",
      "cuerpo": "Burbuja fina y persistente"
    },
    "maridaje": ["Aperitivos", "Mariscos", "Postres ligeros"],
    "temperatura_servida": "6-9°C",
    "disponibilidad": true,
    "stock": 30
  }
]
```

## Categorías Disponibles

```
vinos       → Vinos tinto, blanco, rosado
whisky      → Whiskeys escoceses e internacionales
licores     → Licores, destilados, licores de crema
champagne   → Champagnes, espumantes, proseccos
```

## Emojis Sugeridos por Categoría

### Vinos
- 🍷 Vino general / Vino tinto
- 🍾 Botellas especiales / Champagne

### Whiskies
- 🥃 Whisky
- 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Whisky Escocés

### Licores
- ☕ Licor de café
- 🍸 Licores fuertes / Destilados
- 🍹 Cócteles

### Champagne/Espumantes
- 🍾 Champagne
- 🥂 Brindis

## Cómo Agregar un Nuevo Producto

1. Copiar la estructura de un producto existente
2. Cambiar el `id` por el siguiente número disponible
3. Rellenar todos los campos obligatorios
4. Agregar campos opcionales según disponibilidad
5. Guardar el archivo JSON
6. Crear la página HTML correspondiente en `pages/`

## Validación

Para validar que el JSON es correcto:

1. Usar un validador online: https://jsonlint.com/
2. Asegurar que:
   - Todos los strings estén entre comillas dobles
   - Los números NO tengan comillas
   - Los booleanos sean `true` o `false` (sin comillas)
   - Los arrays estén entre corchetes `[]`
   - Los objetos estén entre llaves `{}`
   - Las comas separen los elementos (menos el último)

## Campos Personalizables

Puedes agregar campos adicionales según necesites:

```json
{
  ...campos_existentes,
  "productor": "Bodega XYZ",
  "tipo_barrica": "Roble Americano",
  "tiempo_envejecimiento": "5 años",
  "premios": ["Medalla de Oro 2022", "Mejor Vino 2021"],
  "acidez": "3.5g/L",
  "azúcar_residual": "2.1g/L",
  "foto_url": "https://...",
  "sku": "VTN-2018-450",
  "especificaciones_especiales": "Edición limitada"
}
```

## Tips para Mejores Resultados

✅ **Nombres Descriptivos**: "Vino Tinto Cabernet Sauvignon 2018" vs "Vino Tinto"

✅ **Descripciones Atractivas**: Menciona características especiales, origen, proceso

✅ **Precios Realistas**: Investigar precios de mercado similares

✅ **Ratings Consistentes**: No todos los productos deben tener 5 estrellas

✅ **Información Completa**: Cuanto más detalle, mejor experiencia del usuario

✅ **Notas de Cata Auténticas**: Basarse en descripción del productor

✅ **Maridaje Realista**: Sugerencias que realmente funcionen con el producto

## Ejemplo de Producto Mínimo (solo campos obligatorios)

```json
{
  "id": 4,
  "nombre": "Licor de Café Artesanal",
  "categoria": "licores",
  "precio": 350,
  "descripcion": "Licor artesanal con sabor intenso a café",
  "rating": 4,
  "imagen": "☕",
  "origen": "Colombia",
  "año": 2022,
  "alcohol": "20%"
}
```

## Ejemplo de Producto Completo (todos los campos)

```json
{
  "id": 5,
  "nombre": "Ron Añejo Premium",
  "categoria": "licores",
  "precio": 650,
  "descripcion": "Ron añejo de 12 años con sabor suave y acaramelado",
  "descripcion_larga": "Ron premium envejecido 12 años en barriles de roble. Proceso artesanal que garantiza un sabor profundo y complejo.",
  "rating": 5,
  "reviews": 89,
  "imagen": "🍸",
  "origen": "República Dominicana",
  "región": "Santiago de los Caballeros",
  "año": 2011,
  "alcohol": "38%",
  "volumen": "750ml",
  "disponibilidad": true,
  "stock": 18,
  "notas_cata": {
    "color": "Ámbar oscuro",
    "aroma": "Caramelo, vainilla y especias",
    "sabor": "Suave, acaramelado con toque de especias",
    "cuerpo": "Cuerpo completo"
  },
  "maridaje": ["Habanos", "Quesos brie", "Chocolates amargos"],
  "temperatura_servida": "Temperatura ambiente",
  "productor": "Casa Ronera XYZ",
  "premios": ["Mejor Ron 2022", "Gold Medal 2021"],
  "tiempo_envejecimiento": "12 años"
}
```

---

**Última actualización**: Enero 2026
**Versión**: 1.0
