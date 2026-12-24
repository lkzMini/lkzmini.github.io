---
name: Servidor casero
description: Una Raspberry Pi 4 con Pi-hole, WireGuard y un bot de Discord en Docker, con backups cifrados, avisos y versiones fijas. Cómo funciona, decisiones y límites.
tagline: Una Raspberry Pi 4 en casa, con backups y avisos.
order: 3
color: yellow
lineTitle: 'Servidor casero: de una falla a un aviso en mi teléfono'
stations:
  - { name: Servicios en Docker, detail: 'Pi-hole, WireGuard, bot de Discord' }
  - { name: Revisión, detail: Cada 5 minutos }
  - { name: Aviso, detail: Un mensaje en Discord }
  - { name: Backup, detail: 'Cifrado con restic, restauración probada' }
decisions:
  - title: WireGuard sin PiVPN
    why: PiVPN me daba errores y era complejo de mantener. WireGuard solo cumplía con lo que necesitaba, así que lo configuré a mano.
  - title: Mi PC trae la copia, la Pi no la envía
    why: Así la Pi no guarda ninguna credencial de mi PC. Un problema en la Pi no le da forma de entrar ahí y borrar la segunda copia.
  - title: Dos caminos de aviso
    why: La Pi avisa las fallas por Discord, pero una máquina apagada no puede avisar que se apagó. Por eso un servicio externo me avisa cuando la Pi deja de dar señales.
  - title: Versiones fijas en lugar de actualizaciones automáticas
    why: En el pasado algunas versiones dieron errores y hubo que cambiarlas. Las actualizaciones se hacen a mano, un servicio por vez y con forma de volver a la versión anterior.
limits:
  - Es un solo equipo, sin redundancia.
  - La recuperación completa en una tarjeta SD nueva está documentada, pero no la ensayé.
  - La VPN no se comprueba desde afuera.
---

## Qué es

Una Raspberry Pi 4 en casa que corre tres cosas en Docker: Pi-hole, una VPN con WireGuard y un bot de Discord escrito en Python que publica noticias y cumpleaños.

Pi-hole filtra el DNS de algunos de mis equipos, no de toda la casa. WireGuard me da acceso remoto a mí y a algunos amigos.

## Qué problema resuelve

Los servicios andaban, pero no había backups automáticos ni avisos, y los contenedores usaban la versión `latest`. Quería enterarme de las fallas, tener una copia a la que volver y saber qué versión estaba corriendo.

## Cómo funciona

Cada 5 minutos la Pi se revisa a sí misma y a sus servicios. Manda un mensaje a Discord cuando algo falla y otro cuando se recupera. Solo mira: no reinicia ni cambia nada. Además le envía una señal de vida a un servicio externo.

Todos los días restic hace un backup cifrado en un disco distinto al de los datos, y mi PC trae una segunda copia. El backup conserva 7 versiones diarias, 4 semanales y 3 mensuales, y se verifica cada semana. Probé restaurar desde la copia de la PC.

Las versiones de los contenedores están fijadas: cambian solo cuando yo lo decido.
