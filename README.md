<div align="center">

<img src="https://media1.tenor.com/m/TKY6DiilJ5wAAAAC/trofeo-pin-brawl-stars.gif" width="200" alt="Trofeo" />

<a href="https://git.io/typing-svg"><img src="https://readme-typing-svg.demolab.com?font=Rubik+Wet+Paint&size=35&pause=1000&color=0000FF&background=13520F00&center=true&vCenter=false&repeat=&random=&width=500&lines=version+3.13+2026" alt="Typing SVG" /></a>

</div>

## Paquetes

| Paquete      | Descripción                                                                                              |
|--------------|----------------------------------------------------------------------------------------------------------|
| assaultcube  | FPS multijugador rápido y gratuito basado en el motor Cube; incluye cliente y servidor nativos para Termux. |
| mangohud     | Overlay de Vulkan para monitorear FPS, temperaturas y carga de CPU/GPU, con build para Termux.            |

## Cómo descargar

Agrega el repositorio de paquetes a Termux:

```bash
wget -O- https://raw.githubusercontent.com/VictorH028/victorh028.github.io/refs/heads/gh-pages/demon-packages/demon-packages-key.asc  | gpg --dearmor > $PREFIX/etc/apt/trusted.gpg.d/demon.gpg
```

```bash
curl -fsSL -o "$PREFIX/etc/apt/sources.list.d/demon-termux-packages.list" https://raw.githubusercontent.com/VictorH028/victorh028.github.io/gh-pages/key/demon-termux-packages.list
pkg update
```

Luego puedes intalar desde apt o pkg:

```bash
pkg install assaultcube 
```

> [!WARNING]
> Si ya tienes **i-haklab** instalado, no es necesario agregar el repositorio ni la clave.
