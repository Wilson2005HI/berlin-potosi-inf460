# Casa Berlin · Sitio web de promoción

Sitio web de promoción de **Casa Berlin (Berlin Store)**, tienda autorizada de Apple
en Potosí, Bolivia: productos originales y garantía real.

Proyecto de la asignatura **INF460 Desarrollo Web Front-End G1_2/2026**.

**Autor:** Wilson Huallpa Ibarra
**Demo:** [enlace de la página publicada, si la publicas]

## Tecnologías

- React + TypeScript (con Vite)
- CSS puro (variables CSS para temas y tamaños de letra)
- React Router (navegación entre páginas)
- i18next (idiomas español e inglés)
- Leaflet + OpenStreetMap (mapa)
- API pública de Hacker News (noticias)

## Funcionalidades

| Requisito | Dónde se cumple |
|---|---|
| 5 páginas o más | 9 páginas más una página 404 (`src/pages/`) |
| 10 componentes o más | 27 componentes (`src/components/`) |
| Página principal y menú | Inicio + menú visible en todas las páginas |
| Responsive (PC y celular) | Menú hamburguesa y diseño adaptable |
| Cambio de tamaño de letra | 5 niveles: pequeño, medio, normal, grande y extra grande |
| Idioma | Español e inglés |
| Combinaciones de color | 3 temas: Titanio, Océano y Noche |
| Encabezado, banner, información y pie | Header, carrusel de 3 imágenes, secciones y Footer |
| Galería con características | Galería con filtro y ventana que muestra las características |
| Mapa geográfico | Mapa de Casa Berlin en la página Ubicación |
| Formulario y listas con imágenes | Cotizar (lista con fotos), Contacto, Catálogo de 76 productos |
| Información desde una API | Novedades: noticias de Apple y tecnología |

## Páginas

Inicio · Catálogo · Galería · Nosotros · Ubicación · Cotizar · Novedades · Preguntas · Contacto

## Instalación y uso

Requisitos: [Node.js](https://nodejs.org) 18 o superior.

```bash
git clone https://github.com/TU_USUARIO/berlin-potosi-inf460.git
cd berlin-potosi-inf460
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
├── components/   # Componentes reutilizables
├── context/      # Ajustes globales (letra, idioma, tema)
├── data/         # Productos, fotos y datos de la tienda
├── hooks/        # Hooks personalizados
├── i18n/         # Textos en español e inglés
├── pages/        # Páginas del sitio
├── services/     # Llamadas a la API
├── types/        # Tipos de TypeScript
└── index.css     # Estilos
```

## Notas

- Los precios y las características de los productos son **referenciales y de ejemplo**.
- Las noticias vienen de una API pública y se publican en inglés.
- Las fotos de los productos se guardan en `public/images/`.


![Inicio](docs/inicio.png)