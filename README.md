# Nuestro Espacio ("nuestra cueva")

Aplicación web tipo diario compartido desarrollada con **HTML5**, **CSS3**, **JavaScript (ES Modules)** y **Firebase Firestore** para publicar notas, recuerdos, fotografías y videos en tiempo real.

## Tabla de Contenidos
1. [Descripción del Proyecto](#descripción-del-proyecto)
2. [Características Principales](#características-principales)
3. [Tecnologías Utilizadas](#tecnologías-utilizadas)
4. [Estructura del Repositorio](#estructura-del-repositorio)
5. [Instalación y Uso Local](#instalación-y-uso-local)
6. [Configuración de Firebase](#configuración-de-firebase)
7. [Glosario](#glosario)
8. [Autor y Licencia](#autor-y-licencia)

## Descripción del Proyecto
Proyecto personal creado en el marco de estudios en desarrollo de software. Permite a dos autores ("DonRo" y "Ella") publicar notas con contenido multimedia en un muro sincronizado en tiempo real.

## Características Principales
- **Muro en tiempo real:** Escucha cambios automáticos desde Firestore mediante `onSnapshot`.
- **Compresión de imágenes en el cliente:** Redimensiona imágenes a un máximo de 800x800 px y calidad JPEG 0.6 usando la API Canvas antes de guardarlas en Base64.
- **Galería de instantes 3D:** Tarjetas interactivas con efecto de giro 3D (hover en PC, clic/teclado en móvil).
- **Contacto directo:** Botón flotante integrado con WhatsApp.

## Tecnologías Utilizadas
- HTML5 / CSS3 (Variables CSS, Grid Bento, Flexbox, 3D Transforms)
- JavaScript ES6+ (Módulos, Promesas, FileReader, Canvas API)
- Firebase Firestore SDK v10.8.0 (CDN modular)
- Google Fonts (`DM Serif Display`, `Inter`) y Font Awesome 6.4.0

## Estructura del Repositorio
```text
Pagina-para-gf/
├── index.html      # Estructura principal y lógica de Firebase
├── style.css       # Estilos, variables de color, grid y animaciones 3D
├── script.js       # Lógica interactiva adicional
├── images/         # Fotografías estáticas de notas y galería
├── videos/         # Recursos de video
├── PaginaRo/       # Recursos adicionales del proyecto
└── README.md       # Documentación del proyecto
```

## Instalación y Uso Local
```bash
git clone https://github.com/ronaldmina722/Pagina-para-gf.git
cd Pagina-para-gf
```
Abre `index.html` usando **Live Server** en Visual Studio Code o cualquier servidor HTTP local.

## Configuración de Firebase
1. Crea un proyecto en Firebase Console y habilita **Cloud Firestore**.
2. Crea una colección llamada `notas`.
3. Configura tus reglas de seguridad (Firestore Security Rules) antes de publicar en producción.
4. Reemplaza el objeto `firebaseConfig` en `index.html` si deseas usar tu propia instancia.

## Glosario
- **DonRo / Ella:** Identificadores de los dos autores del diario compartido.
- **onSnapshot:** Función de Firestore que mantiene la interfaz sincronizada en tiempo real.
- **Base64:** Codificación de texto usada para almacenar imágenes comprimidas directamente en el documento.

## Autor y Licencia
Desarrollado por **Ronald Mina** ([@ronaldmina722](https://github.com/ronaldmina722)).