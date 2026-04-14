# Portal de Notas — Diseño Frontend Accesible

Módulo de interfaz web para consulta de calificaciones académicas, desarrollado como trabajo independiente de la asignatura **Ingeniería Web** de la Universidad Cooperativa de Colombia.

Implementa **4 consideraciones de accesibilidad** según el estándar **WCAG 2.1 nivel AA**.

---

## Consideraciones A11Y implementadas

| Ref. | Consideración | Criterio WCAG 2.1 |
|------|--------------|-------------------|
| G | HTML semántico estructural (`header`, `nav`, `main`, `footer`, `section`, `aside`, `table`) | 1.3.1 — Nivel A |
| E | Formularios accesibles (labels vinculados, errores descriptivos, `aria-invalid`, `aria-describedby`) | 1.3.1 y 3.3.1 — Nivel A |
| C | Contraste de color ≥ 4.5:1 en todo el texto (validado con WebAIM Contrast Checker) | 1.4.3 — Nivel AA |
| A + F | Navegación completa por teclado y skip link ("Saltar al contenido principal") | 2.1.1 y 2.4.1 — Nivel A |

---

## Instalación y ejecución

### Requisitos
- Node.js ≥ 18 (para el servidor de desarrollo)
- o simplemente un navegador moderno (el proyecto es HTML/CSS/JS puro)

### Opción A — Sin dependencias (abre directo)

```bash
# Clona o descarga el repositorio
cd portal-notas/src
# Abre index.html en tu navegador
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Opción B — Con servidor local (recomendado para pruebas de auditoría)

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000` en tu navegador.

---

## Estructura del proyecto

```
portal-notas/
├── src/
│   ├── index.html   # Estructura semántica principal
│   ├── styles.css   # Estilos con contraste validado
│   └── app.js       # Lógica de validación accesible
├── package.json
└── README.md
```

---

## Capturas del proyecto

### Vista principal
![Vista principal del Portal de Notas con formulario de búsqueda](capturas/vista-principal.png)

### Tabla de notas generada
![Tabla de calificaciones con badges de estado aprobado/reprobado](capturas/tabla-notas.png)

### Skip link visible al hacer Tab
![Skip link "Saltar al contenido principal" visible con teclado](capturas/skip-link.png)

### Auditoría Lighthouse — Accesibilidad
![Puntuación Lighthouse: 100 en accesibilidad](capturas/lighthouse.png)

### Auditoría WAVE — 0 errores
![WAVE sin errores críticos en las secciones implementadas](capturas/wave.png)

---

## Cómo verificar las consideraciones

### Navegación por teclado (Consideración A + F)
1. Abre `index.html` en Chrome o Firefox
2. Presiona `Tab` — el **skip link** debe aparecer en la parte superior
3. Continúa con `Tab` para navegar por todos los elementos interactivos
4. El foco debe ser visible en cada elemento (anillo azul)

### Contraste de color (Consideración C)
- Herramienta: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Par principal: `#1a1a1a` sobre `#ffffff` → **17.1:1** ✓
- Badges aprobado: `#155724` sobre `#d4edda` → **7.9:1** ✓

### Formulario accesible (Consideración E)
1. Haz clic en "Consultar notas" sin seleccionar nada
2. Verán los mensajes de error descriptivos con ícono ⚠
3. El foco se mueve automáticamente al primer campo inválido

### HTML semántico (Consideración G)
- Inspecciona el DOM en DevTools
- Verifica: `<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`, `<table>` con `<caption>` y atributos `scope`

---

## Licencia

Proyecto académico — Universidad Cooperativa de Colombia, 2025.
