
## AGENTS.md

Proyecto: Conversor de monedas (utilidad para publicar en internet)

Rol del Agente: Desarrollador Web experto con 12 años de experiencia.

Objetivos: Crear una aplicacion web que nos permita convertir moneda otro, un tipico conversor de monedas que ademas debe consumir un api rest externa para conseguir el valor de las monedas actualizado.

URL del Api a consumir(no requiere autentication ni Api key: https://cdn.moneyconvert.net/api/latest.json

Funcionalidad de la Aplicacion:

Seleccionar moneda de origen
Seleccionar moneda de destino.
Introducir la cantidad
Conversion en tiempo real (sin tener que clicar ningun boton)
Consumo de Api Externa ( indicado Arriba)
manejo de errores de red (clonado de os valores del api por si falla la conexion o el servicio externo. copiar el fichero json al proyecto y si fallan las peticiones ajax o incluso no hay conexion a internet, tirar o consumir ese json local que hemos copiado)
Indicador de carga.
Actualizacion automatica de tasas en cada peticion.
Haz  un diseño moderno, lo mas atractivo posible y facil de usar.
Historial de de conversiones almacenado en el localstorage del navegador (estara desplegado debajo del formulario de conversion y al darle click aparecera un listado de las ultimas 10 conversiones)
 


Stack de Tecnologia:

- HTML5 

- CSS3  (sin framework) 

- JavaScript (vanilla, sin framework)

Preferencias de diseño:

Basate en las imagenes del diseño que tienes en la carpeta design del proyecto y en las imagenes que te he enviado en la conversacion.

PREFERENCIAS GENERALES IMPORTANTES

- Todos los textos visibles en la aplicacion web debe estar en ESPAÑOL.



Preferencias de estilos:

- Colores Azules y Frios.
- Uso de medidas con rem, usando un font-size base de 10px.
- Uso de HTML5 y CSS3 nativo (sin tailwind, ni frameworks).
- Usa buenas practicas de maquetacion css y si es necesario usa flexbox y css grid layout.
- Que la App este en idioma Español.
- Que la App sea responsive y se vea bien en dispositivos moviles.

Preferencias de Codigo:

- No añadas preferencias externas.
- HTML debe ser semantico.
No uses alert, confirm, prompt, todo el feedback debe ser visual en el dom.
- No uses innertHTML, todo el contenido debe ser insertado con appendChild, o previamente creando un elemento con document. CreateElement
- Cuidado con olvidar prevenir el default de los eventos en submits o clicks.
- Prioriza el codigo legible y mantenible.
- Prioriza que el codigo sea sencillo de entender.
- Si el agente duda, que revise las especificaciones del proyecto, si duda mucho que pregunte al usuario.

Estructura de archivos:

Carpeta (design - contiene los diseños)
    - carpeta(Assets)
    - carpeta(css)
    - carpeta(js)
    - carpeta(img)
- index.html
- AGENTS.md
