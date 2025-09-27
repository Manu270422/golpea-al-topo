# 🐹 Whack-a-Mole Pro 🎯  

¡Bienvenido a **Whack-a-Mole Pro**, un juego web clásico de **Golpear al Topo** desarrollado con **HTML, CSS y JavaScript**!  
Este proyecto está optimizado como **PWA (Progressive Web App)** para que puedas instalarlo en tu **móvil o PC** y jugar **offline**.  

---

## 🚀 Características  

- 🎮 Juego dinámico con niveles de dificultad (Fácil, Medio, Difícil).  
- 🏆 Registro de récords con **localStorage**.  
- 🎵 Sonidos interactivos (golpe, aparición, game over).  
- 📱 **Diseño responsive** (PC + móviles).  
- ⚡ **Instalable como app** gracias a **PWA**.  
- 📴 Funciona **offline** con **Service Worker**.  

---

## 📂 Estructura del proyecto  

```
WHACK-A-MOLE/
│
├─ img/
│   ├─ icon-192.png      # Ícono PWA móvil
│   ├─ icon-512.png      # Ícono escritorio / splash screen
│   └─ mole.png          # Imagen del topo
│
├─ sounds/
│   ├─ hit.mp3           # Sonido al golpear
│   ├─ pop.mp3           # Sonido al aparecer
│   └─ gameover.mp3      # Sonido al terminar
│
├─ index.html            # Interfaz principal del juego
├─ style.css             # Estilos visuales
├─ script.js             # Lógica del juego
├─ manifest.json         # Configuración PWA
├─ service-worker.js     # Cache y offline
└─ README.md             # Documentación
```

---

## ⚡ Instalación y uso  

1. **Clonar el repositorio**  
   ```bash
   git clone https://github.com/Manu270422/whack-a-mole-pro.git
   cd whack-a-mole-pro
   ```

2. **Abrir el juego**  
   Abre `index.html` en tu navegador, o usa un servidor local:  
   ```bash
   npx serve
   ```

3. **Instalar como App (PWA)**  
   - En Chrome/Edge → Menú → *Instalar Whack-a-Mole Pro*.  
   - En Android/iOS → *Agregar a pantalla de inicio*.  

---

## 🌐 Despliegue en GitHub Pages  

1. Subir tu proyecto a un repositorio en GitHub.  
2. Ir a **Settings → Pages → Branch → main → / (root)**.  
3. Tu juego quedará disponible en:  
   ```
   https://manu270422.github.io/whack-a-mole-pro/
   ```

---

## 📱 Progressive Web App (PWA)  

- **Íconos recomendados:**  
  - `icon-192.png`: para móviles y notificaciones.  
  - `icon-512.png`: para escritorio y splash screen.  

- **Service Worker:**  
  - Cachea archivos estáticos.  
  - Permite jugar **sin conexión**.  
  - Se actualiza automáticamente en cada versión.  

---

## 🛠️ Tecnologías utilizadas  

- **HTML5** → estructura del juego.  
- **CSS3** → estilos, diseño responsive.  
- **JavaScript** → lógica del juego.  
- **PWA** → instalación + offline.  

---

## 🏆 Créditos  

Desarrollado con ❤️ por Manu.  
Inspirado en el clásico *Whack-a-Mole*.  

---
