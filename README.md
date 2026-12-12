# IA para negocios: de los datos a la decisión

Material de apoyo de la conferencia **“Inteligencia artificial para la gestión: de los datos a la decisión”**, presentada en el Día del Administrador 2026.

Ejemplos prácticos para usar la inteligencia artificial generativa en tareas de administración, finanzas, ventas y operaciones, tanto en un emprendimiento como dentro de una empresa. Todo funciona con asistentes de IA gratuitos y sin conocimientos de programación.

🌐 **Ver el material:** https://jona866.github.io/ia-para-negocios/

## Contenido

| Recurso | Descripción |
|---|---|
| [Guía de prompts](https://jona866.github.io/ia-para-negocios/guia.html) | Plantillas listas para copiar: analizar ventas, crear publicaciones para redes, atender clientes y tareas de oficina. Se adaptan a tres tipos de negocio. |
| [Glosario de IA generativa](https://jona866.github.io/ia-para-negocios/glosario.html) | Conceptos clave (tokens, ventana de contexto, agentes, alucinaciones…) explicados sin tecnicismos, con ejemplos interactivos. |
| [Tips básicos](https://jona866.github.io/ia-para-negocios/tips.html) | Cómo convertir una idea en un buen prompt, cómo mejorar una respuesta, copywriting para redes sociales e imágenes con IA. |
| [Archivos de práctica](datos/) | Ventas ficticias de tres negocios para replicar los ejercicios. |

## Archivos de práctica

Ventas ficticias de septiembre a noviembre de 2026:

- `datos/ventas_postres_dulce_antojo.xlsx`: repostería casera
- `datos/ventas_cafeteria_cafe_tres_cuadras.xlsx`: cafetería de barrio
- `datos/ventas_comida_casera_cocina_dona_mari.xlsx`: cocina económica yucateca

Cada archivo incluye:

- Una columna de **clientes y teléfonos inventados**, para practicar a borrar datos personales antes de subir información a una herramienta de IA.
- Algunos **errores a propósito** (un producto mal escrito, una cantidad fuera de lo normal y celdas vacías), para practicar la verificación de resultados.

## Cómo replicar el ejercicio

1. Descarga uno de los archivos de práctica.
2. Borra las columnas **Cliente** y **Teléfono**.
3. Súbelo a tu asistente de IA y usa las plantillas de **“Analizar tus ventas”** de la guía, en orden.
4. Revisa si la IA detectó los errores y compara al menos un número con tu Excel.
5. Usa el hallazgo para crear una publicación con las plantillas de **“Crear contenido para redes”**.

## Uso responsable

- 🟢 **Verde:** precios, menú, catálogo, información pública, ideas.
- 🟡 **Amarillo:** ventas y gastos propios, siempre sin nombres ni teléfonos.
- 🔴 **Rojo:** datos de clientes o empleados, cuentas, contraseñas, información confidencial.

Verifica siempre lo que genera la IA. La decisión y la responsabilidad son tuyas.

## Estructura del repositorio

```
├── index.html          Página principal
├── guia.html           Guía de prompts
├── glosario.html       Glosario de IA generativa
├── tips.html           Tips básicos
├── assets/
│   ├── estilos.css     Paleta de colores, menú y estilos compartidos
│   └── descargas.js    Confirmación antes de descargar archivos
├── datos/              Archivos de práctica (Excel)
└── .nojekyll           Indica a GitHub Pages que publique los archivos tal cual
```

Las páginas son HTML estático, sin dependencias ni instalación. Se pueden abrir directamente en el navegador y se adaptan a computadoras y celulares (modo claro y oscuro automático).

Los archivos de práctica no se descargan automáticamente: al tocarlos aparece una ventana que pide confirmar la descarga. Para que otro enlace pida confirmación, agrégale el atributo `data-descarga="nombre-del-archivo"` (y opcionalmente `data-meta="Excel · 34 KB"`) en una página que cargue `assets/descargas.js`.

## Publicar en GitHub Pages

1. Sube los cambios a la rama `main` del repositorio.
2. En GitHub, entra a **Settings → Pages**.
3. En **Build and deployment**, elige **Source: Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos el sitio estará disponible en https://jona866.github.io/ia-para-negocios/
