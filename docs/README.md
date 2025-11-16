# Curso de Astro y Headless CMS

## ¿Otro Framework?

- Astro es una opción muy potente cuando se está desarrollando un sitio web centrado en contenido, se desea mantener una buena base de código y es necesario que sea rápido mientras se ofrece una buena experiencia de usuario.
- React es una opción estupenda si es requerido construir un sitio dinámico o una Single Page Application (SPA).

## Tipos de renderizado

Para recordar los tipos de renderizado que existen actualmente son los siguientes:

### HTML Estático

![Flujo renderizado de HTML estático](./imgs/rendering/StaticHTML.png)

El servidor envía al navegador del usuario el código HTML sin realizar algún tipo de modificación.

### Clásico con PHP

![Flujo renderizado de clásico con PHP](./imgs/rendering/ClassicPHP.png)

El servidor ejecuta código PHP, procesa la información y usualmente usando plantillas, renderiza código HTML que es enviado al navegador del usuario.

### Aplicaciones CSR / SPA

![Flujo renderizado de apps CSR/SPA](./imgs/rendering/AppCSRSPA.png)

En este caso el servidor no envía un archivo HTML, sino que envía una base HTML acompañado de una gran cantidad de código Javascript que ejecuta el navegador del usuario, de este modo el navegador es el encargado de montar el código HTML según las instrucciones del Javascript recibido.

### Server Side Rendering (SSR)

![Flujo server side rendering](./imgs/rendering/SSR.png)

El servidor genera el HTML en la primera petición, de este modo el navegador puede presentar completamente cargada la página permitiendo un SEO correcto y una carga inicial más rápida. Luego ocurre la llamada hidratación, la cuál consiste en el Javascript de la aplicación toma el control y sincroniza el HTML generado con el framework de turno que estemos usando en el cliente. A partir de ahí la navegación es realizada desde el lado cliente como en una SPA, permitiendo que las páginas sean cargadas mucho más rápido sin tener que pedir todo al servidor.

### Static Site Generation (SSG)

![Flujo Static Site Generation](./imgs/rendering/SSG.png)

El HTML es generado solo al momento de la compilación o build time, lo que crea todos los archivos estáticos, haciendo que este funcione como si fuera el primer método de renderizado de **HTML Estático**.

### Renderizado híbrido

Algunos frameworks permiten combinar los métodos de renderizados con **SSG** y **SSR**, esto permite una mayor velocidad en la interacción de una aplicación que tiene contenido estático y dinámico. Aunque todo depende del framework y el código escrito, a modo orientativo en el siguiente gráfico puede verse las diferentes velocidades entre los distintos tipos de renderizado.

![Comparativa de tiempos de renderizado entre los tipos mencionados anteriormente](./imgs/rendering/TimeVsRendering.png)

Algunas apreciaciones que surgen a partir del gráfico son las siguientes:

- El código puro es lo más rápido, pero para aplicaciones grandes sería un problema mantener toda una base de código y crearía una gran complejidad de uso.
- SSG puede funcionar igual de rápido que si fuera código puro, pero eso depende del framework. La diferencia es que aquí si es posible tener un código mantenible por la posibilidad de crear una base de código en componentes, funciones, etc.
- Para los demás métodos, hay más tiempos de procesamiento, pero esto no indica que sean malos sino que todo va a depender de su aplicación.

La conclusión es que **SSG** será la mejor opción si nuestro sitio está orientado al contenido que va a cambiar poco, necesitamos tener un buen SEO y cargas rápidas; mientras que los demás métodos serán útiles en aplicaciones que seán muy dinámicas y su contenido cambie constantemente.

## ¿Qué es Astro?

Es un framework Javascript orientado a sitios web de contenido, lo que permite un uso orientado a funnels de marketing, blogs, e-commerce, entre otros. Entre sus características más destacadas están las siguientes:

- Por defecto Astro solo coloca el Javascript que sea necesario, si no lo es solo compila en HTML y CSS.
- Integración con otros frameworks como React, Vue, Svelte, etc.
- El enrutamiento está basado en la organización de carpetas en la que sea organizado el código.
- Tiene un middleware que permite ejecutar tareas de autenticación, registro de eventos, o manejo de datos.
- Tiene su propio controlador de variables de entorno.

Más info en [Astro](https://astro.build/), [Astro Docs](https://docs.astro.build) o [Discord server](https://astro.build/chat).

### Funcionalidades ricas de Astro

En caso de necesitar interactividad en una página web, usualmente usamos Javascript para hacer peticiones a un backend o para realizar alguna otra funcionalidad dinámica, pero si ese dinamismo se vuelve muy complejo y por ejemplo toca mantener estados, en Javascript puro sería un poco más complejo. Por lo cuál, Astro cuenta con la funcionalidad de **Client Islands** donde es posible usar frameworks como React, Svelte, Vue, etc; y en conjunto existen las **Server Actions** que permite la ejecución de acciones como el registro de los datos de un formulario de registro.

## Creación de un proyecto con Astro

Para la creación de un nuevo proyecto Astro se siguen los siguientes pasos:

1. Ejecutar en un terminal el comando `npm create astro@latest`. Si se requiere otra versión no se usa **latest** sino la versión deseada.
2. En el terminal aparecerá la pregunta **Where should we create your new project?**, esto se responde dando la ubicación donde quiero mi proyecto. Si tengo una carpeta vacía ya creada y ejecuté el comando dentro de ella, solo debo colocar un punto `.`, sino coloco el nombre de la carpeta que tendrá el proyecto. En mi caso en donde ejecuté el comando del paso 1, le indiqué a Astro que creara el proyecto en la carpeta `./astro-headless-cms`.
3. Luego aparecerá la pregunta **How would you like to start your new project?**, de las 4 opciones que muestra usé la última opción _Use minimal (empty) template_, de este modo tengo la estrucutura del proyecto con solo una página.
4. Las otras preguntas son si se instalan las dependencias (seleccioné si para ahorrarme un `npm install`) y si se inicializa un repositorio (en mi caso seleccioné si para ahorrarme el `git init`).
5. Por último, Astro se encarga de configurar todo y solo es correr el comando `npm run dev`.

### Algunas configuraciones

Para mantener un código formateado, vamos a hacer uso de Prettier, para lo cuál lo vamos a instalar en las dependencias del proyecto usando el comando `npm install --save-dev prettier` y después instalamos un plugin para formatear los archivos de astro con el comando `npm install prettier-plugin-astro --save-dev`, luego se crea un archivo `.prettierrc` con la siguiente información:

```json
{
  "plugins": ["prettier-plugin-astro"],
  "overrides": [
    {
      "files": "*.astro",
      "options": {
        "parser": "astro"
      }
    }
  ]
}
```
