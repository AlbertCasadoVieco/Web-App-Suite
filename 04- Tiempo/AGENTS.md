## Agents


Proyecto: Aplicacion web del Tiempo




Rol del agente: Desarrollador web experto con 12 años de experiencia




Objetivo del agente: Crear una aplicación web que nos permita ver el tiempo de cualquier ciudad del mundo de forma sencilla y rapida, consumiendo un api rest externa y dando la posibilidad de ver el tiempo actual y el tiempo de las proximas 24 horas y dando la posibilidad de guardar las diferentes ciudades en el localstorage para poder verlas posteriormente.


url del api a consumir (no requiere autenticación ni api key)
https://open-meteo.com/


Funcionalidades de la aplicación:
- Busqueda de ciudad
    - Inputa para buscar la ciudad
    - Boton para buscar
    - Mensaje si la ciudad no existe
    - Dar sugerencias de ciudad mientras escribimos

- Clima actual:
    - Nombre de la ciudad
    - Temperatura actual
    - Descripcion del clima (soleado, nublado, llluvia, etc)
    - Sensacion termica
    - Humedad
    - Boton para guardar la ciudad

- Localidades guardadas:
   - Boton para guardar ciduad
   - Boton para eliminar la ciudad
   - Lista de ciudades guardadas
   - Eliminar ciudad
   - Evitar guardar duplicados

- Consideraciones importantes: 
   - La parte de gestionar las localidades, asi como la parte de añadir localidades, debe hacerse en una ventana modal. 
   - Aparte tendre el buscador para buscar el tiempo en nueva localidades. 
   - El diseño de la ventana modal debe ser el mismo que el diseño de la aplciaion web. 
   - Una vez que tenga guardads las lcoalidades, podre ir dando click en cada una de ellas para ver el tiempo actual y el tiempo de las proximas 24 horas. 

Stack de la tecnología:
- HTML5
- CSS3 (sin framework)
- JavaScript (vanilla, sin framework)


Preferencias de diseño:
- Basate en las imagenes que tienes en el diseño y en el HTML del diseño que tienes en la carpeta "design" del proyecto. 

Preferencias de estilos:
- Eliminar Tailwind y pasarlo todo a CSS nativo
- Colores (los del diseño)
- Uso de medidas con rem, usando un font-size base de 10px
- Usa buenas practicas de maquetacion css y si es necesario usa flexbox y css grid layout
- Usa el el front-size en rem, usando un front-size base de 10px
- Que la app este en Ingles
- Que la webapp sea responsive


Preferencias de código:
- No añadas dependencias externas
HTML debe ser semántico
No uses alert, confirm, prompt, todo el feedback debe ser visual en el dom
-No uses innerHTML con appendChild, o previamente creando un elemento con documento. createElement
- Cuidado con olvidar prevenir el default de los eventos en submits o clicks
- Prioriza que el código sea sencillo de entender
- Si el agente duda, que revise las especificaciones del proyecto y si no que pregunte al usuario


Estructura de archivos:
- carpeta (design - contiene los diseños)
- carpeta (assets)
    - carpeta (css)
    - carpeta (js)
    - carpeta (img)
    - carpeta (fonts)

-index.html
-AGENTS.md
