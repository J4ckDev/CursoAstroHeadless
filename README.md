# Astro Headless CMS

Este proyecto fue el que desarrollé durante el curso, el comando usado para inicializar este proyecto fue `npm create astro@latest -- --template minimal`

## 🚀 Estructura del proyecto

El proyecto está compuesto por la siguiente estructura:

```text
/
├── public/ -> Archivos estáticos del proyecto como las imágenes.
├── src/
│   └── pages/ -> Páginas del proyecto
│       └── index.astro
├── astro.config.mjs -> Configuración del proyecto
└── package.json -> Dependencias
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

## 🧞 Comandos disponibles

Todos los comandos que pueden ejecutarse para el proyecto en el terminal:

| Command                   | Action                                            |
| :------------------------ | :------------------------------------------------ |
| `npm install`             | Instalar dependencias                             |
| `npm run dev`             | Iniciar un servidor local en `localhost:4321`     |
| `npm run build`           | Compilar el proyecto a la carpeta `./dist/`       |
| `npm run preview`         | Previsualizar la compilación antes del despliegue |
| `npm run astro ...`       | Ejecutar los comandos de astro como`astro check`  |
| `npm run astro -- --help` | Obtener la ayuda de Astro CLI                     |
