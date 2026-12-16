# Diario de desarrollo
Este documento incluye un trazado del desarrollo realizado a diario

## Formato del documento
El documento sigue el formato (Dia)(Letra del mes) - (Resumen) con un cuerpo, donde día es el número de dia de realización, letra del mes es la inicial del mes y el resumen es una descripción breve del cuerpo de la entrada. Donde no se precisa la hora se ha realizado a lo largo del día.

### 11D y 12D - Preparaciones para el Sprint 1
#### Tareas realizadas
##### Trabajo inicial para levantar el stack
En el día de hoy se ha creado una rama `develop`. Bajo ella, se ha creado una carpeta `api` en el repositorio, y esta se ha inicializado con npm de tal forma que el código se ubique dentro junto a los archivos `package.json` que definen las librerias a utilizar inicialmente. **Esto hace que la tarjeta kanban `Tener el stack en pie` se ubique bajo `En progreso`**. Al final del día 12 de diciembre, se ha considerado terminada la tarjeta, y se ha movido a **`Hecho`**
#### Problemas y soluciones
##### Arranque de la API
Para el arranque de la API se ha decidido dejar dos script npm: `npm run dev` (entorno de desarrollo) y `npm start` (entorno de producción. Más tarde se usara para el despliegue con Docker). Los comandos realizan lo siguiente:
- `npm run dev`: Utiliza la librería npm `nodemon` para iniciar una instancia de Node con refresco automático. Permite que en un entorno de desarrollo, al realizar cambios bajo el código, se tire y vuelva a iniciar por si solo. Arranca `index.js`
- `npm start`: Utiliza directamente `node` para arrancar `index.js`
##### Logging
Uno de los principales problemas que ha surgido ha sido como realizar el registro (log) de las distintas partes (por ahora la base de datos MariaDB y el backend Node.JS con Express ). Se ha decidido unificar la forma en la que se registra la información con un archivo personalizado `logger.js` (con los rigenes establecidos con `status.js`). Este esta diseñado para aceptar un mensaje, de donde viene, y este saca una linea informativa estructurada de forma que la pueda leer con claridad tanto un humano como una herramienta de logs automatizada. Tiene el formato `[ORIGEN] {"message": "Cuerpo del mensaje"}`
##### Conexión con MariaDB
Se ha utilizado la librería `sequelize` para conectar con MariaDB. Esta tiene sus logs conectados a `logger` y al igual que la API Express utiliza las variables de entorno bajo `.env`, utilizando el esquema visible en `.env.example`
##### Definición del despliegue Docker
Se ha decidido realizar el despliegue, tal y como indicaba el documento, con un fichero Docker Compose (`compose.yaml`) que levanta la API y el SGBD MariaDB. Además, se va a realizar el despliegue de la API utilizando un `Dockerfile`, de forma que la API tenga su propia imagen de Docker basada en `node:lts`, en vez de utilizar la imagen base, para que:
- El despliegue no suponga desplegar `node:lts`, descargar todas las dependencias, cargar los archivos con bind mounts/volumenes directamente, etc.
- Tengamos todo unificado, de forma que, si alguien quiere levantar nuestra API, solo tenga que levantar la imagen - no un montón de componentes con posibilidad de fallo (y si falta un .env.example? Y si quieres corregir el código sin volver a mandar una carpeta de archivos de código fuente entera?)

Haciendo que la API se construya partiendo de un Dockerfile basado de `node:lts` conseguimos:
- Que el despliegue sea solo descargar la imagen y lanzarla: evitamos las esperas que suponen el descargar dependencias
- Que todo esté unificado: quien despliega solo necesita la imagen y unas variables de entorno de referencia. Si ocurre algo con la API, se vuelve a generar una imagen para realizar correciones (bugfixes, vulnerabilidades, actualizaciones de características...)

#### Cambios
No han habido cambios sobre lo establecido en la documentación anterior.
#### Proximos pasos
En los siguientes días se va a intentar comenzar la implementación de las historias de usuario. En orden cronológico:
- Autenticacion: definición de modelos Sequelize basados en el esquema SQL para `user`, `role` y su relación. Endpoints de registro y inicio de sesión. (HU-05, HU-06)
- Implementación mínima inicial del Frontend para implementar la capacidad de cierre de sesión (HU-07)
- Preparación: definición del resto de modelos (`item`, tablas EAV, `cliente`, etc.) y sus relaciones, respetando el esquema SQL (Sin HU definido pero necesario para el CRUD)
- Implementación del endpoint de creación (C de CRUD) cumpliendo lo establecido en el documento (HU-01)

### 16D - Mas preámbulo para el Sprint 1
#### Tareas realizadas
##### Funcionalidad de JWT y su variable de entorno añadida
Se ha añadido una nueva utilidad para JWT (`src/utils/jwt.js`) para manejar los JSON Web Tokens. Consiste de dos funciones: una para generar y otra para validar. Se ha creado así para unificar el uso de la variable de entorno del Backend `JWT_SECRET` que acuerda el secreto entre el Frontend Angular y Backend Express JS. Se ha utilizado la libreria `jsonwebtoken` instalada anteriormente
##### Middleware para rutas inexistentes
Se ha creado un middleware Express para capturar las rutas no encontradas. Su funcion es lanzar un error que captura en manejador de errores para que por un lado salga con `logger` por consola y por otro lado devuelva a quien ha realizado la petición un mensaje adecuado con su código HTTP establecido
##### Actualización Dockerfile
Se ha actualizado el Dockerfile para utilizar la variante de la imagen **node** `node:lts-slim` en vez de la anterior `node:lts`. Esto se ha hecho porque, por ahora, no han ocurrido errores causados por utilizar imagenes ligeras, y esto ha ahorrado más o menos **1GB**
#### Problemas y soluciones
##### ¿Cómo se aplica JWT al proyecto?
Para aplicar `jsonwebtoken` ha surgido el siguiente problema: la librería solo expone dos funciones. Una para generar, y otra para verificar. Ambas, de forma isolada, aceptan el secreto JWT. Como se ha observado que puede causar problemas de escalabilidad en un futuro, se ha creado `src/utils/jwt.js` para centralizar el uso de `jsonwebtoken`, utilizando este archivo la variable de entorno `JWT_SECRET`.
#### Cambios
No han habido cambios sobre lo establecido en la documentación anterior.
#### Proximos pasos
Los próximos pasos no han cambiado desde `11D y 12D - Preparaciones para el Sprint 1`