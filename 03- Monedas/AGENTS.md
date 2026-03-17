## Agents


Proyecto: Conversor de monedas




Rol del agente: Desarrollador web experto con 12 años de experiencia




Objetivo del agente: Crear una aplicación web que nos permita convertir el valor de cualquier moneda a otro. Un tipico conversor de monedas que además debe consumir una api externa para conseguir el valor de las monedas actualizado. 


url del api a consumir (no requiere autenticación ni api key)
https://cdn.moneyconvert.net/api/latest.json


Funcionalidades de la aplicación:
-Seleccionar moneda de origen
-Seleccionar moneda de destino
- Introducir la cantidad
- Conversión en tiempo real, sin tener que clicar ningun boton, usando la API externa (https://cdn.moneyconvert.net/api/latest.json)
- Manejo de errores de red (clonado de valores de api por si falla la conexión o el servicio externo,  copiar el fichero json al proyecto y si fallan las peticiones ajax o incluso no hay conexión a internet, tirar o consumir ese json local que hemos copiado)
- Indicador de carga
- Actualización automática de las tasas en cada petición
- Historial de conversiones almacenado en el localstorage del navegador (estará plegado debajo del formulario de conversión y al darle click aparecerá un listado de las ultimas 10 conversiones)


Stack de la tecnología:
- HTML5
- CSS3 (sin framework)
- JavaScript (vanilla, sin framework)

Preferencias generales:
- Lenguaje de la aplicacion en ingles

Preferencias de estilos:
- Basate en las imagenes que tienes en el diseño en la carpeta design del proyecto y las imagenes que te he enviado en la conversación. 


Preferencias de código:
- No añadas dependencias externas
- HTML debe ser semántico
- No uses alert, confirm, prompt, todo el feedback debe ser visual en el dom
- No uses innerHTML con appendChild, o previamente creando un elemento con documento. createElement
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
