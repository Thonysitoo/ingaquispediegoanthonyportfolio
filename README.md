# ⚡ Diego Anthony Inga Quispe — Portafolio Profesional & AI-Native

> Portafolio web modular, de alto rendimiento y diseño de impacto visual para **Diego Anthony Inga Quispe** (Desarrollador Full Stack, Móvil & AI-Native).

---

## 🌟 Características Principales

- **Arquitectura Modular & Limpia**: Separación estricta de responsabilidades en CSS y JS (ES6 Modules) sin dependencias pesadas.
- **Dual Theme Engine**: Conmutador fluido entre Modo Oscuro (*Cyber-Slate*) y Modo Claro (*Clean Neo-Tech*) con persistencia en `localStorage`.
- **AI-Native Interactive CLI**: Consola de terminal interactiva para que reclutadores y clientes puedan probar comandos en tiempo real (`whoami`, `projects`, `stack`, `ai-demo`, `sunat`, `contact`).
- **Showcase de Proyectos de Ingeniería**: Visor modal interactivo con carrusel de capturas de pantalla, filtrado por categorías y vistas técnicas.
- **Visor HD de Certificaciones**: Modal con zoom y etiquetas de competencias técnicas.
- **Micro-animaciones & Canvas**: Partículas interactivas, contadores dinámicos con aceleración cúbica y efecto de tipeo en el hero.
- **Optimizado para Vercel**: Configuración lista en `vercel.json` con cabeceras de seguridad y caché inmutable.

---

## 📁 Estructura del Proyecto

```
MYPORTFOLIOCV/
├── index.html              # Estructura semántica HTML5 y metadatos SEO
├── vercel.json             # Configuración de despliegue y headers para Vercel
├── css/
│   ├── variables.css       # Tokens de diseño y variables CSS (Dark/Light)
│   ├── base.css            # Resets, tipografía base y scrollbar
│   ├── components.css      # Botones, badges, cards, terminal y filtros
│   ├── layout.css          # Estructura de secciones, navbar y modales
│   └── animations.css      # Keyframes, scroll reveal y micro-interacciones
├── js/
│   ├── config.js           # Datos desacoplados de proyectos y certificaciones
│   ├── theme.js            # Lógica del conmutador de temas
│   ├── navigation.js       # Barra de progreso, navbar glass y drawer móvil
│   ├── modal.js            # Visor modal de carruseles y certificados
│   ├── terminal.js         # Intérprete de comandos de la terminal AI
│   └── main.js             # Entrada principal y observadores de animación
└── images/                 # Recursos visuales y capturas
```

---

## 🚀 Guía Paso a Paso: Subir a GitHub y Desplegar en Vercel

### Paso 1: Subir el proyecto a GitHub

1. Abre tu terminal en la carpeta del proyecto (`c:\Users\Usuario\Documents\MY THINGS\MYPORTFOLIOCV`).
2. Inicializa el repositorio Git:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit - modular ai-native portfolio"
   ```
3. En tu cuenta de [GitHub](https://github.com/new), crea un nuevo repositorio llamado `portafolio-diego-inga` (puedes dejarlo público).
4. Vincula y sube tus cambios:
   ```bash
   git branch -M main
   git remote add origin https://github.com/i2415907-design/portafolio-diego-inga.git
   git push -u origin main
   ```

---

### Paso 2: Desplegar en Vercel (Gratis & en 1 Clic)

1. Ingresa a [Vercel](https://vercel.com/) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en el botón **"Add New..."** -> **"Project"**.
3. Selecciona tu repositorio `portafolio-diego-inga` y haz clic en **"Import"**.
4. En la configuración de Framework Preset selecciona **"Other"** (Vercel detectará automáticamente tu `index.html` y `vercel.json`).
5. Haz clic en **"Deploy"**.
6. ¡Listo! En menos de 30 segundos tendrás tu enlace público de producción con certificado SSL automático (ej. `https://portafolio-diego-inga.vercel.app`).
