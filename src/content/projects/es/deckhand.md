---
name: Deckhand
description: Usá un teléfono Android como control remoto de una PC con Windows en la red de tu casa, sin nube ni cuenta. Cómo funciona, decisiones y límites.
tagline: Tu teléfono como control remoto de tu PC. Sin nube y sin cuenta.
order: 2
color: blue
lineTitle: 'Deckhand: de un teléfono a una PC'
stations:
  - { name: Teléfono Android, detail: Kotlin nativo }
  - { name: Red de casa, detail: 'HTTPS, certificado fijado' }
  - { name: Agente en Windows, detail: 'C# y .NET' }
  - { name: 'OBS, apps, sensores', detail: Solo lo que permitiste }
card:
  summary: Maneja OBS, abre apps, vigila temperaturas y errores de hardware e instala actualizaciones. Anda fluido en un teléfono con 1 GB de RAM.
  image: ../images/deckhand/deckhand-pc.png
  imageAlt: La ventana de Deckhand en la PC, eligiendo qué elementos de OBS muestra el teléfono
  link: { label: Código y descarga, url: 'https://github.com/lkzMini/deckhand' }
decisions:
  - title: El teléfono fija el certificado de la PC
    why: En una red de casa no hay una autoridad certificadora pública en la que apoyarse. Al emparejar comparás la huella en las dos pantallas; desde ahí el teléfono solo acepta ese certificado y no envía nada si cambia. Que la PC cambie de IP no rompe el emparejamiento.
  - title: Los dispositivos mandan identificadores, nunca comandos
    why: Las rutas, los argumentos y los enlaces se configuran en la PC. La API no acepta datos de ejecución de un cliente, así que un teléfono emparejado solo puede usar lo que ya estaba permitido.
  - title: El agente nunca corre con privilegios elevados
    why: Corre como usuario común. Windows solo les da las temperaturas de CPU y discos a los administradores, así que esas salen de un servicio chico, opcional y aparte, que no recibe ninguna entrada y solo escribe lecturas.
  - title: OBS solo se cierra cuando es seguro
    why: El agente se niega mientras OBS está transmitiendo o grabando, mientras el búfer de repetición o la cámara virtual están activos, o cuando no puede saberlo. Si no, OBS haría una pregunta en una PC sin nadie adelante y se podría perder material sin guardar.
limits:
  - Está pensado para una red hogareña. No conviene exponerlo a internet.
  - Del lado de la PC solo funciona en Windows y del lado del teléfono solo en Android, versión 7.1 o posterior.
  - Las temperaturas de CPU y discos necesitan el servicio de sensores opcional y el driver PawnIO.
  - Las actualizaciones que piden permisos de administrador hay que aprobarlas en la PC.
  - La lista de actualizaciones se lee del texto que imprime winget, así que las filas que no se entienden del todo quedan afuera.
  - El release publicado trae la app de Android. El agente de la PC se compila desde el código.
screenshots:
  - image: ../images/deckhand/deckhand-android-obs.png
    alt: Dos pantallas del teléfono en la pestaña OBS, una en reposo y otra en vivo con la grabación en pausa y el micrófono silenciado
    caption: Pestaña OBS, en reposo y en vivo. Renders de las pantallas de la app.
  - image: ../images/deckhand/deckhand-android-pc.png
    alt: Tres pantallas del teléfono con el audio y las acciones de la PC, un apagado pendiente que se puede cancelar y el monitor de hardware
    caption: Pantallas de PC, energía y monitor. Renders de las pantallas de la app.
  - image: ../images/deckhand/deckhand-pc.png
    alt: La ventana de Deckhand en la PC, eligiendo qué escenas, entradas de audio y acciones de OBS muestra el teléfono
    caption: En la PC elegís qué muestra el teléfono.
links:
  - { label: Código en GitHub, url: 'https://github.com/lkzMini/deckhand' }
  - { label: Último release, url: 'https://github.com/lkzMini/deckhand/releases/latest' }
---

## Qué es

Un control remoto personal para una PC con Windows 11, desde un teléfono Android en la red de tu casa. No hay nube, ni cuenta, ni interfaz web.

## Qué problema resuelve

Permite manejar la PC sin estar sentado frente a ella: transmitir y grabar con OBS, abrir y cerrar apps, cambiar el volumen, bloquear o apagar, mandar un enlace, actualizar programas y revisar temperaturas y errores de hardware.

## Cómo funciona

En la PC corre un agente chico en la bandeja del sistema, escrito en C# y .NET, y una app nativa en Kotlin le habla por HTTPS. Para emparejarlos, la PC muestra un código de un solo uso que vence a los dos minutos, y comparás la huella del certificado en las dos pantallas. Cada teléfono recibe su propio token, que en la PC se guarda solo como hash y podés revocar cuando quieras.

Desde una ventana en la PC se eligen las apps y las escenas, entradas de audio y acciones de OBS que muestra el teléfono. El agente le habla a OBS en forma local, a través de su servidor WebSocket. El teléfono consulta el estado de OBS solo mientras esa pestaña está en pantalla, y la PC toma muestras para el monitor solo cuando un teléfono las pide.
