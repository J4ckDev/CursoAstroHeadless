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

### Trabajando en Astro

Para escribir ejecución de código Javascript en el servidor para usarlo en los archivos `.astro`, al inicio del archivo existe algo llamado **fences**, lo cuál demarca en el framework la ejecución del código Javascript. Por ejemplo para un **Hello World** se haría lo siguiente:

```jsx
---
const title = "Hello World";
---

<html>
...
  <h1>{title}</h1>
...
</html>
```

Si por ejemplo realizo una petición a una URL como `https://dog.ceo/api/breeds/image/random` para obtener una imagen aleatoria de perritos y la ejecuto en el archivo `.astro`, como este framework por defecto está en modo SSG, al hacer un `npm run build` la aplicación ejecuta el código Javascript, obtiene la URL y esta quedará como un `src` estático con la ubicación a la última imagen generada aleatoriamente.

```jsx
---
const res = await fetch("https://dog.ceo/api/breeds/image/random");
const response = await res.json();
const dogImageUrl = response?.message ?? imageError;

// Si en la compilación dogImageUrl es igual a https://images.dog.ceo/breeds/gaddi-indian/Gaddi.jpg entonces el HTML resultante será
---

<html>
...
  <img src="https://images.dog.ceo/breeds/gaddi-indian/Gaddi.jpg" alt="Random Dog" style="max-width: 400px; height: auto;">
...
</html>
```

Si requiero ejecutar código Javascript en el cliente, solo debo hacer uso de una etiqueta script, crear los archivos Typescript que contienen el código e importarlos para hacer uso de ellos. Por ejemplo a continuación se hizo la lógica para obtener un gato al hacer clic en un botón:

- Archivo `cat.ts`

  ```ts
  async function getCatImage() {
    const res = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await res.json();
    return data[0].url;
  }

  export const setupGetCatButton = () => {
    const buttonGetCatImage = document.getElementById("cat-image-button");
    const catImage = document.getElementById("cat-image") as HTMLImageElement;

    if (buttonGetCatImage && catImage) {
      buttonGetCatImage.addEventListener("click", async () => {
        const fact = await getCatImage();
        catImage.src = fact;
      });
    }
  };
  ```

- Fragmento del archivo `index.astro`

  ```jsx
    <html>
      ...
      <div>
        <button id="cat-image-button">Get Cat Image</button>
      </div>
      <div>
        <img id="cat-image" style="max-width: 400px; height: auto;" />
      </div>
    </html>
    <script>
      import { setupGetCatButton } from "./cat";
      setupGetCatButton();
    </script>
  ```

### Componentes

Son fragmentos de código reutilizables que usualmente se guardan en la carpeta components. Así como en React, estos componentes pueden recibir props, pero la diferencia es que las props de un componente Astro en el lado cliente solo son ejecutadas una sola vez, por lo que **no es posible interactuar con las props y mucho menos pasar props de tipo callback**. Si se requiere un componente vivo, esto se soluciona con las **Client Islands** y ahí se decide si ese componente es ejecutado en el servidor o en el lado cliente.

### Gestión de estilos CSS

Si se usa CSS puro, es posible tener un archivo CSS global y también es posible tener archivos CSS por componente usando un scope. En caso de querer usar Tailwind, Astro tiene un pugin para integrarlo.

Para importar un archivo CSS se usa la línea de código `import "ruta/al/archivo.css"` y para estilos propios de un componente, al final del archivo se crea una etiqueta style que Astro automáticamente identificará para asignar estilos propios de ese componente.

### Layouts

Con el objetivo de reutilizar código para diferentes interfaces, es posible hacer uso de layouts, lo que nos permite crear una estructura para usarlo en las diferentes páginas de la aplicación. Para eso en los archivos del layout hacemos uso de la etiqueta `<slot />`, con la cuál le indicamos a Astro que ahí debe montar los children que le indiquemos. Es posible tener múltiples slot en un mismo layput siempre y cuando se le asigne un ID, para que Astro sepa donde montar lo que le indiquemos.

### Gestión de colecciones Markdown

Astro ofrece esta opción interesante para usar archivos markdown con contenido y metadatos, esto es útil para mostrar documentación técnica o para mostrar un blog. Usando las **fences** adicionamos los metadatos que queremos mostrar en el archivo markdown, y para validar esos metadatos creamos
la definición de como estará estructurada la colección y mediante Zod validamos que se cumplan esas indicaciones.

Ahora para crear las rutas de los archivos Markdown, se usa un archivo dinámico `[slug].astro` y se crea la función `getStaticPaths` para que Astro nos pueda generar las rutas de los archivos markdown.

## ¿Qué es un CMS?

Un CMS es un sistema de gestión de contenido que permite crear, almacenar y entregar el contenido de un sitio web a los usuarios finales sin la necesidad de un conocimiento técnico avanzado. Usualmente cuenta con interfaces amigables al usuario, lo que permite mantener sitios web accesibles fácilmente incluso para principiantes.

## Formas para gestionar contenido

Entre las diferentes formas para gestionar contenido podemos encontrar las siguientes:

### Trabajando con HTML

Suponiendo que queremos desarrollar nuestra página de empresa con secciones como quienes somos, contacto, misión, visión, etc. En esta opción se seguirían los siguientes pasos para su funcionamiento:

![Funcionamiento de un CMS con HTML puro](./imgs/cms/HTML.png)

Las principales desventajas de esto son las siguientes:

- Dependemos de un desarrollador para modificar y actualizar las páginas creadas.
- El mantenimiento es complicado porque toca repetir elementos de la página como el footer, el header, y en general todos los elementos compartidos entre páginas.

### Desarrollar mi intranet o mi CMS

Para evitar la dependencia de un desarrollador y que el creador de contenido pueda crear las nuevas páginas del sitio web, se puede desarollar un CMS desde cero, que es una aplicación que ya cuenta con todas las herramientas necesarias para editar o crear nuevas páginas. Los pasos para su funcionamiento podrían resumirse en los siguientes:

![Funcionamiento de un CMS desarrollado desde cero](./imgs/cms/CMSPropio.png)

Algunas desventajas de esto son las siguientes:

- Hay que realizar más desarrollo para permitir esa autogestión de contenido.
- Hay más complejidad, ya es necesario una base de datos, un medio de autenticación para diferenciar usuarios visitantes o clientes, de los administradores o gestores de contenido.
- Es posible que las páginas carguen más lento porque toca cargar la información para después mostrarla al usuario.
- Hay que pensar en la administración de la memoria del servidor donde sean guardados los ficheros como imágenes, PDFs, etc.

### Usar un CMS ya desarrollado

Para evitar reinventar la rueda, es posible usar CMS ya desarrollados como Wordpress o Joomla, esto nos ahorraría mucho tiempo porque ya tienen todas las herramientas necesarias para su uso. Los pasos para su funcionamiento serían los siguientes:

![Funcionamiento de un CMS ya desarrollado](./imgs/cms/CMSExistente.png)

Aunque está es una buena opción, pueden surgir los siguientes inconvenientes:

- Necesitamos una infraestructura más compleja para desplegar el CMS.
- Limitamos al usuario a una tecnología en concreto, lo que no daría mucha flexibilidad.
- Los plugins de funcionalidad pueden empezar a tener incompatibilidades entre sí por falta de actualizaciones.
- Todo el tiempo toca estar verificando las últimas actualizaciones de aplicación y servidor para evitar problemas de seguridad.
- El rendimiento puede empeorar en algún punto, ya que con todas las abstracciones que tiene un CMS puede generar problemas en tiempos de respuesta. En la siguiente imagen puede observarse dicha limitación:

  ![Problemas de rendimiento con un CMS](./imgs/cms/CMSRendimiento.png)

  Aunque esto podría tratarse de corregir con caché y todo tipo de optimizaciones, esto puede llevar mucho trabajo.

### Headless CMS

Un Headless CMS es un sistema de gestión de contenido que se centra exclusivamente en crear, almacenar y entregar contenido, sin encargarse de como se presenta al usuario final. Esto permite que a través de una API se obtenga el contenido y permita la flexibilidad de mostrarlo en una aplicación web, en una aplicación móvil, etc. En la siguiente imagen puede observarse de forma visual como funciona el headless CMS:

![Funcionamiento de un Headless CMS](./imgs/cms/HeadlessCMS.png)

Además, esta opción se lleva muy bien con Static Site Generation, lo que permite un mejor SEO y generación más rápida de las páginas web que solicite un usuario final.

Algunos Headless CMS que existen son los siguientes:

- [Strapi](https://strapi.io)
- [Contentful](https://contentful.com)
- [Sanity](https://sanity.io)
- [Content Island](https://contentisland.net)

## Desarrollo del proyecto final

En el caso del curso usaremos como Headless CMS a **Content Island**, y como aplicación clonaremos un blog inicial con el comando `git clone https://github.com/content-island/workshop-start-step`, al cual le serán adicionadas las funcionalidades requeridas para este punto del curso.

Luego de registrarme en la platafora, hice un proyecto y usé la plantilla de **Sitio Personal**, esto me generó todo lo necesario para poderlo integrar en el proyecto final del curso. En la [documentación](https://docs.contentisland.net/es/get-started/personal-site/) se puede encontrar otras partes que se pueden modificar del proyecto.

Para integrar en el proyecto Astro el contenido, es posible usar una librería que ofrece la plataforma de Content Island, la cuál instalé con el comando `npm install @content-island/api-client`.

Como la interacción con Content Island requiere un API KEY, integramos una variable de entorno llamada `CONTENT_ISLAND_SECRET_TOKEN` y en el archivo `astro.config.mjs` fue adicionada la siguiente configuración en el objeto de `defineConfig`:

```javascript
import { defineConfig, envField } from 'astro/config';
//otro código
export default defineConfig({
  env: {
    ...,
    schema: {
      CONTENT_ISLAND_SECRET_TOKEN: envField.string({
        context: 'server', // Define si es una variable de entorno disponible en el servidor o en el cliente
        access: 'secret', // El nivel de acceso
        optional: false, // Si es una variable opcional
        default: 't0k3nex4mpl3', // Valor por defecto si no existe la variable de entorno
      }),
    },
  },
})
```

También fue creado un archivo `client.ts` en la carpeta `libs` para inicializar Content Island y posteriormente usarlo en los pods o donde se requiera.

## Integración de React

Astro permite integrar librerias y otros frameworks, en nuestro caso usaremos React para hacer la gestión de los likes de los posts. Para configurar esto se siguieron los siguientes pasos:

1. Instalar React con el comando `npm install @astrojs/react`.
2. En el archivo `astro.config.mjs` adicionar lo siguiente en la configuración del objeto `defineConfig`:

   ```javascript
   import react from '@astrojs/react';
   // otro código
   export default defineConfig({
     integrations: [react()],
     ...
   })
   ```

Es importante mencionar que la integración de librerías o frameworks dentro de astro se haría para interactividad más avanzada, en este caso para entender su manejo se hizo la gestión de likes con el localstorage y un componente de React. En el mundo real se haría con una conexión a una API y los likes los alamacenaría la base de datos.

## Creando el componente

El componente del like es el siguiente:

```jsx
import { useState, useEffect } from 'react';

export const LikeButton: React.FC = () => {
  const [likes, setLikes] = useState<number>(0);

  useEffect(() => {
    const storedLikes = localStorage.getItem('likes');
    if (storedLikes) {
      setLikes(parseInt(storedLikes, 10));
    }
  }, []);

  const handleLike = () => {
    const newLikes = likes + 1;
    setLikes(newLikes);
    localStorage.setItem('likes', newLikes.toString());
  };

  return (
    <div className="flex items-center">
      <button
        type="button"
        className="group w-fit cursor-pointer rounded-full p-1 transition-colors duration-300"
        aria-label="Like"
        title="Like this post"
        onClick={handleLike}
      >
        <svg
          aria-hidden="true"
          className="flex h-5.5 w-5.5 items-center justify-center transition-colors duration-300 group-hover:text-red-500"
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M12 19.75a.75.75 0 0 1-.53-.22L4.7 12.74a5 5 0 0 1 0-7a4.95 4.95 0 0 1 7 0L12 6l.28-.28a4.92 4.92 0 0 1 3.51-1.46a4.92 4.92 0 0 1 3.51 1.45a5 5 0 0 1 0 7l-6.77 6.79a.75.75 0 0 1-.53.25m-3.79-14a3.44 3.44 0 0 0-2.45 1a3.48 3.48 0 0 0 0 4.91L12 17.94l6.23-6.26a3.47 3.47 0 0 0 0-4.91a3.4 3.4 0 0 0-2.44-1a3.44 3.44 0 0 0-2.45 1l-.81.81a.77.77 0 0 1-1.06 0l-.81-.81a3.44 3.44 0 0 0-2.45-1.02"
          />
        </svg>
      </button>
      <span className="text-xs">{likes}</span>
    </div>
  );
};

export default LikeButton;
```

Ahora para usarlo y que mantenga su interactividad, en donde se use debe invocarse de la siguiente forma:

```jsx
<LikeButton client:load />
```

Con `client:load` nos aseguramos de que Astro monte el componente interactivo, si omitimos esto astro lo renderiza de forma estática y no funcionaría. También se puede debuggear desde la pestaña Sources del navegador al abrir la ventana de herramientas de desarrollador.

## Actions de Astro

Las Actions de Astro ejecutan código en el servidor y esto es útil para hacer peticiones a un backend. En nuestro caso como no tenemos un backend usaremos las Actions para guardar la cantidad de likes de los post en la memoria del servidor, esto sería a modo de ejemplo porque lo correcto es guardarlo en una base de datos. La configuración de las Actions es realizada siguiendo estos pasos:

1. Instalar un adaptador al proyecto dependiendo del servidor que vaya a utilizarse, puede ser NodeJS, Netlify o Deno. En nuestro caso elegimos NodeJS para que nos atemos a un proveedor específico de Cloud, por lo cuál instalamos el runtime con el comando `npm install @astrojs/node`. **Es importante tener en cuenta que al momento de usar un adaptador de este estilo, en el build Astro dejará de generar un sitio web estático y el contenido deberá desplegarse en un servidor que ejecute el runtime elegido.**
2. Una vez instalado, nos vamos al archivo `astro.config.mjs` en el cuál importamos y configuramos el adapator elegido de la siguiente forma:

   ```javascript
     import node from '@astrojs/node';
     // otro código
     export default defineConfig({
       adapter: node({
         mode: 'standalone'
       }),
       ...
     })
   ```

   Existen varios modos, en el **standalone** crea su propio servidor Node y en el modo **embedded** se integra a un servidor Node existente.

3. Por último, hay que crear una carpeta llamada `actions` en la raíz de la carpeta `src/`.

### Uso de las Actions

Ahora para usar las Actions, hay que crear un archivo `index.ts`, dentro de la carpeta `actions` creada anteriormente, en el cual se debe exportar un objeto `server` que contendrá las actions definidas usando la función `defineAction`.

Luego de crear las funciones necesarias para almacenar los likes, se hizo la siguiente configuración en el archivo `index.ts`.

```javascript
import { defineAction } from 'astro:actions';

import { addLike, getLikes } from './repository';
import type { LikesResponse } from './model';

export const server = {
  addLike: defineAction<LikesResponse>({
    async handler(slug) {
      return { likes: await addLike(slug) };
    },
  }),
  getLikes: defineAction<LikesResponse>({
    async handler(slug) {
      return { likes: await getLikes(slug) };
    },
  }),
};
```

Luego se usaron estas funciones en el componente de likes usando `import { actions } from 'astro:actions';`, y ya con el objeto actions disponible, nos permite acceder a las funciones que necesitemos. En caso de que el autocompletador de código no detecte las actions, con el comando `npm run build` se puede mostrar nuevamente, o si se había corrido el código con `npm run dev` se para el servidor y se vuelve a ejecutar.

Otro ejemplo donde se pueden usar Actions, es el manejo de formularios, para este ejemplo haremos uso de [Resend](https://resend.com/home) para enviar correos electrónicos fácilmente. Para instalarlo en el proyecto se ejecutó el comando `npm install resend`.

## Transiciones entre páginas

Como Astro no es una SPA, la experiencia de usuario podría verse menos fluída por la recarga completa de las páginas web. Esto se soluciona con el soporte de los navegadores en **View Transitions**, por lo que Astro ofrece unas transitions para lograr esa fluidez.

Para este proyecto en el archivo `layout.astro` se importa el `ClientRouter` de `astro:transitions` y colocamos este componente al final del head. Con esto ya logramos una interacción más fluida al colocar un fade.

Ahora si se quiere una animación personalizada en la que cuando se haga clic en un post se muestre una animación donde el título del listado crezca cuando se haga clic en el post, podemos usar `transition:name` para relacionar los tags h correspondientes a los títulos mostrados tanto en el componente `Body` del pod **post** y el componente `PostCard` del pod **post-collection**.

## Server side rendering y streaming

Astro permite trabajar de forma híbrida con Server Side Rendering y Static Site Generation. En nuestro caso usaremos el runtime de NodeJS que configuramos de la misma forma como en la sección de [Actions de astro](#actions-de-astro), luego en el archivo `index.astro` añ inicio de las fences se coloca `export const prerender = false;` para indicarle a Astro que no use SSG y en su defecto use SSR.

Ahora como en el ejemplo se cargan imágenes de una API externa, como estás cargan muy rápido se le adicionó un timeout de 5 segundos para simular esa demora, esto con el objetivo de observar el streaming (envío del HTML por partes) que tiene configurado astro por defecto, permitiendo así que el contenido de la página que esté listo sea enviado al cliente mientras se carga el resto de contenido. Para lograr esto, se dividió la página en componentes, uno para la imagen de un gato y otro para la imagen de un perro y como ambos componentes se renderizan de forma asíncrona, Astro carga primero al perro y luego al gato.

En caso de que un layout haga algún await y dentro tiene varios slot, para evitar que eso bloquee el streaming podemos usar la directiva `server:defer` y adicionalmente podemos inyectar un indicador de carga indicando el slot `fallback` para indicarle al usuario que parte del sitio aún se está cargando.
