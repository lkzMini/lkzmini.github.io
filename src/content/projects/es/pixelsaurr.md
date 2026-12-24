---
name: Pixelsaurr
description: Una app de escritorio liviana para editar fotos, ilustraciones y video en Windows y Linux. Cómo funciona, qué decisiones tiene detrás y sus límites.
tagline: Edición de fotos, ilustración y video en una sola app de escritorio liviana.
order: 1
color: orange
lineTitle: 'Pixelsaurr: de un push a un instalador'
stations:
  - { name: Push a GitHub, detail: 'C# y Avalonia' }
  - { name: Build y pruebas, detail: 950 pruebas automatizadas }
  - { name: Instalar y quitar, detail: El paquete se prueba en Linux }
  - { name: Release, detail: Windows y Linux }
card:
  summary: El borrado de fondo corre en tu propia computadora. Lo que exportás es igual a la vista previa, porque la app dibuja cada cuadro.
  image: ../images/pixelsaurr/pixelsaurr-video.png
  imageAlt: Pixelsaurr editando un video en una línea de tiempo
  link: { label: Código y descarga, url: 'https://github.com/lkzMini/pixelsaurr' }
decisions:
  - title: Una app nativa en .NET y Avalonia, no una vista web
    why: Un solo código cubre Windows y Linux, Avalonia dibuja con el mismo motor Skia que los lienzos propios, y yo ya trabajaba en C#. Descarté Electron, Tauri y otras interfaces web.
  - title: La app renderiza la exportación y FFmpeg solo comprime
    why: La app genera cada cuadro y cada sonido de un video con el mismo código que la vista previa. Hacerlo con filtros de FFmpeg implicaba una segunda versión de las transiciones y los efectos de audio, que podía no coincidir con lo que ves. El costo es que componer usa el procesador.
  - title: El modelo que encuentra el sujeto corre en tu computadora
    why: Quitar un fondo por color falla con pelo, animales y grupos, y un modelo local los resuelve sin que ninguna foto salga de la máquina. Tarda varios segundos y usa cerca de 1,5 GB de memoria mientras trabaja; con menos de 2 GB libres, la app recurre al color y lo avisa.
  - title: Los instaladores solo quitan lo que trajeron
    why: El paquete lleva una lista de sus propios archivos. Actualizar y desinstalar tocan solo esos, así que un proyecto guardado dentro de la carpeta del programa se queda donde está.
limits:
  - Los archivos de Windows no están firmados, así que Windows muestra una advertencia la primera vez.
  - En Linux lo compilan y prueban máquinas, y todavía no lo usó una persona.
  - Debería funcionar en Windows 10, pero nadie lo probó. No hay versiones para Mac, celulares ni computadoras ARM.
  - Mientras un proyecto de video está abierto en Windows, sus archivos no se pueden mover ni borrar.
  - Muchas capas grandes ocupan mucha memoria, cerca de 1,7 GB con veinte capas de 24 megapíxeles.
screenshots:
  - image: ../images/pixelsaurr/pixelsaurr-image.png
    alt: Editor de imágenes con una capa de texto rotada y seleccionada sobre un paisaje de montañas, y la lista de capas a la derecha
    caption: Editor de imágenes, con objetivos, capas y carpetas.
  - image: ../images/pixelsaurr/pixelsaurr-illustration.png
    alt: Editor de ilustraciones con un afiche hecho de un rectángulo, un círculo, un triángulo y un título
    caption: Editor de ilustraciones.
  - image: ../images/pixelsaurr/pixelsaurr-video.png
    alt: Editor de video con biblioteca de medios, vista previa y una línea de tiempo con pistas de video y audio
    caption: Editor de video, con grabación de voz en off.
links:
  - { label: Código en GitHub, url: 'https://github.com/lkzMini/pixelsaurr' }
  - { label: Último release, url: 'https://github.com/lkzMini/pixelsaurr/releases/latest' }
---

## Qué es

Un programa de escritorio para editar imágenes, dibujar ilustraciones y armar videos simples. Es nativo, funciona sin conexión a internet y no pide cuenta. Corre en Windows y Linux, en inglés y en español.

## Qué problema resuelve

Está pensado para alguien que nunca editó una foto ni un video. Cada botón dice lo que hace, una barra abajo indica el paso siguiente, y el editor de imágenes arranca preguntando qué querés lograr en vez de mostrar una lista de herramientas.

## Cómo funciona

La app tiene tres editores: imágenes con capas y carpetas, ilustraciones vectoriales y una línea de tiempo de video con varias pistas de video y audio. El trabajo se guarda en archivos de proyecto `.pixelsaurr`, y cada tanto queda una copia por si la computadora se apaga.

Está escrito en C# con Avalonia y SkiaSharp. Magick.NET abre y exporta imágenes, FFmpeg decodifica y comprime video, OpenAL Soft maneja el audio y ONNX Runtime ejecuta el modelo BiRefNet lite para quitar fondos.

GitHub Actions compila y prueba cada cambio en Windows y Ubuntu. Un tag de versión además genera el instalador y el zip de Windows y el paquete de Linux; los instala, actualiza y quita en una máquina limpia, y deja un release en borrador. Una persona decide cuándo publicarlo.
