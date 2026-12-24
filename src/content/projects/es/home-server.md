---
name: Servidor casero
description: Una Raspberry Pi 4 siempre encendida en casa, con Docker, Pi-hole, WireGuard configurado a mano y un bot de Discord escrito en Python.
tagline: Una Raspberry Pi 4 que queda encendida.
order: 3
color: yellow
lineTitle: 'Servidor casero: una Raspberry Pi 4 siempre encendida'
stations:
  - { name: Docker, detail: Cada servicio en un contenedor }
  - { name: Pi-hole, detail: DNS para la casa }
  - { name: WireGuard, detail: Configurado a mano }
  - { name: Bot de Discord, detail: 'Python, noticias y cumpleaños' }
---

## Qué es

Una Raspberry Pi 4 en casa que queda encendida.

## Cómo funciona

Todo corre en Docker, incluidos Pi-hole y WireGuard. Pi-hole es el servidor DNS de la casa. WireGuard, una VPN, está configurado a mano, sin PiVPN ni wg-easy, y también les da acceso a algunos amigos. Un bot de Discord escrito en Python publica noticias y cumpleaños.
