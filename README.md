# storit
Gestor de inventario centralizado para una empresa (proyecto de final de grado)

## Despliegue con Docker
El repositorio contiene archivos de la familia `Dockerfile` para construir la imagen a gusto propio en un entorno local. Más adelante se publicará la imagen en Docker Hub. Por ahora, se puede construir bajo `api/` con el siguiente comando:
```bash
docker build -t storit-api:v0.1.0 .
```

## Como ejecutarlo
La API de Storit se proporciona como una imagen Docker lista para desplegar, junto a un archivo `.env.example` de ejemplo para `.env` que proporciona las variables necesarias (contraseña BBDD) y opcionales (configuración de conexión a BBDD, CORS, ...) **NOTA: La referencia de variables de entorno se ubica bajo `.env.example`**

### Ejecutar el Backend y BBDD
Para lanzar el Backend `api/` de storit junto a su BBDD de tipo MariaDB necesaria, se proporciona la plantilla `api/compose.yaml`. La plantilla, de por si, proporciona una forma fácil de lanzar rapidamente el Backend de storit junto a MariaDB con Docker Compose sin necesidad de realizar nada más. **AVISO: Para despliegues reales, fuera de pruebas, se recomienda altamente cambiar la contraseña bajo el fichero `.env` (`DB_PASSWORD`)**

Un ejemplo de despliegue basado en la plantilla, desde cero, sin imagen desde Docker Hub sería:
```bash
# Clonamos el repositorio (rama main principal, estable)
git clone https://github.com/davidlaoo/storit.git

# Vamos al directorio del Dockerfile
cd storit/api

# Construimos la imagen
docker build -t storit-api:v0.1.0 .

# Desplegamos con compose.yaml
# (lanza mariadb y storit-api)
docker compose up -d
```

### Ejecutar el Frontend
## Web
El frontend se proporciona como un proyecto Angular bajo la rama `frontend`. Por defecto, en esta rama se proporciona una demo web con GitHub Pages bajo https://davidlaoo.github.io/storit. La rama se puede clonar con Git para descargar el código fuente y realizar exportaciones a un lugar distinto:
```bash
# Clonamos el repositorio (rama frontend)
git clone -b frontend https://github.com/davidlaoo/storit.git

# Accedemos a la raiz y realizamos la exportación
cd storit
ng build # Para construir el exportado web estático

# Solo quedaría copiar los ficheros del
# exportado generado bajo dist/storit/browser/
# a un alojamiento estático
# (Apache/NGINX, GitHub Pages, Vercel, ...)
```

## Aplicación móvil
También se proporciona la posibilidad de realizar un exportado móvil. Por simplicidad, solo se documenta el exportado a la plataforma móvil Android (`.apk`), dado que es la única a la cual se le proporciona soporte por ahora. También se simplifica la documentación solo indicando las instrucciones para los S.O. **Windows** y **Linux**. Los sistemas **macOS** también tienen soporte, pero no se ha documentado.

**AVISO:** Por razones de simplificación se indican las instrucciones de exportado en modo **debug**. Esto se debe a que el exportado es mucho más facil de documentar: un exportado de producción requiere de pasos adicionales para la firma del **.apk** y comandos diferentes.

El proceso de clonado es el mismo que el de **Web**, pero para construir se utiliza Capacitor y se necesitan el **Java JDK 21** y el **SDK de Android**. En Windows, se recomienda reemplazar el SDK Android directamente con **Android Studio**
```bash
# Suponemos que las rutas (PATH) del SDK de Android
# (con o sin Android Studio) se han configurado previamente.
# Lo mismo con el Java JDK

# Clonamos el repositorio (rama frontend)
git clone -b frontend https://github.com/davidlaoo/storit.git

# Accedemos a la raiz
cd storit

# Exportación con Windows
cd android
.\gradlew.bat assembleDebug

# Exportación con Linux
cd android
chmod +x gradlew
./gradlew assembleDebug
```

En ambos casos, el .apk exportado se ubica bajo: `android/app/build/outputs/apk/debug/app-debug.apk`