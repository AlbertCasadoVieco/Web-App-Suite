Prompt Portafolio Personal

## Agents


Proyecto: Webapp de recetas

Rol del agente: Desarrollador web experto con 12 años de experiencia

Objetivo del agente: Crear una aplicación web de recetas donde podamos ver y buscar recetas.

- Parte Publica:
  - Listado de recetas
  - Detalle de recetas con ingredientes
    - Ingredientes
    - Pasos
    - Tiempo de preparacion
    Seccion de comentarios (que solo puede contestar el autor de la receta, una vez identificado)
  - Buscador de recetas
  - Filtros por tipo (en el buscador y en el listado de recetas)



- Parte Privada(para usuarios logueados / puede hcaer estas cosas, se desbloquan estas funcionalidades):
- Crear receta (en la pagina de perfil)
- Editar receta (en la pagina de perfil)
- Eliminar receta (en la pagina de perfil)
- Guardar recetas como favoritas (en cualquier listado / detalle de cualquier receta)
- Ver recetas favoritas (sera una seccion aparte que aparezca en el menu de la web con un icono de corazon)
- Los usuarios pueden votar las recettas (en el detalle de la receta)
- Los usuarios pueden comentar las recetas (en el detalle de la receta)
- Los usuarios pueden seguir a otros usuarios (en el detalle de la receta)
- Opciones para modificar los datos del perfil (subir avatar, modificar nombre, mail, contraseña)

- Backend:
  - Haremos el backend en Supabase
  - Login y registro de usuario con Supabase
  - Y se guardaran los usuarios, las recetas, los ingredientes, los comentarios y los votos en una base de datos de Supabase (hazlo de la forma mas adecuada y sencilla posible)


Stack de la tecnología:
- HTML5
- CSS3 (sin frameworks)
- JavaScript 
- React + Next.js
- Supabase

Rellenar la base de datos y las tablas esten creadas (seed o seeding de datos):
- La base de datos se llama: Mis recetas
- Puedes usar el MCP @mcp:supabase-mcp-server para trabajar con la bbdd
- Una vez que la base de datos este creada, rellena la base de datos con datos de prueba (seed o seeding de datos)
- Me tienes que crear usando el MCP de Supabase que hay conectado een el gente: 
  - 10 usuarios
  - 107 recetas (distribuyelas como quieras entre los usuarios)
  - Todos los ingrediente necesarios para las recetas
  - 25 comentarios
  - 5 votos por receta
  - 5 favoritos por usuario

Preferencias de diseño:
- Basate en las imagenes que tienes en en la carpeta "design" del proyecto. 

Preferencias de estilos:
- Hacerlo todo con CSS nativo.
- Todo el CSS debe ir en un archivo (no disecciones css entre los diferentes componentes)
- Colores (los del diseño)
- Uso de medidas con rem, usando un font-size base de 10px
- Usa buenas practicas de maquetacion css y si es necesario usa flexbox y css grid layout
- Usa el el front-size en rem, usando un front-size base de 10px
- Que la app este en Ingles
- Que la webapp sea responsive


Preferencias de código:
- No añadas dependencias externas innecesarias
- HTML debe ser semántico
- No uses alert, confirm, prompt, todo el feedback debe ser visual en el dom
-No uses innerHTML con appendChild, o previamente creando un elemento con documento. createElement
- Cuidado con olvidar prevenir el default de los eventos en submits o clicks
- Prioriza que el código sea sencillo de entender
- Si el agente duda, que revise las especificaciones del proyecto y si no que pregunte al usuario

Estructura de archivos:
 AGENTS.md (donde se encuentran las especificaciones del proyecto)
- carpeta (design - contiene los diseños)
- Que la estructura de archivos del proyecto sea la más adecuada para react con next (investiga buenas practicas y la forma mas sencilla de estructurar el proyecto) 