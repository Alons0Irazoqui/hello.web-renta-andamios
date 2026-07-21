# Brief de Proyecto — Sitio Web Renta de Andamios y Herramientas

## 1. Resumen del proyecto

Landing page para un negocio de **renta de andamios y herramientas para construcción**, gerenciado por **Andrés López Castañeda**.

El desarrollo se hará sobre una **plantilla base de HTML ya existente**. Ya se entregó por separado un prompt inicial con las instrucciones para adaptar dicha plantilla al negocio. Este documento es un complemento con la información del negocio, el branding y los requisitos visuales que debe cumplir el resultado final.

> **Importante:** este README no define ni sugiere la estructura de secciones de la página. La estructura a seguir es la de la plantilla base ya provista.

---

## 2. Información del negocio

- **Rubro:** Renta de andamios y herramientas para construcción.
- **Gerente:** Andrés López Castañeda.
- **Teléfono / WhatsApp:** +52 686 142 0936
- **Facebook:** https://www.facebook.com/photo.php?fbid=1308178740963388&set=a.112054560575818&type=3&mibextid=rS40aB7S9Ucbxw6v

### Servicios / productos en renta

- Andamios
- Andadores
- Elevadores
- Generadores
- Martillos demoledores
- Escaleras
- Puntales

---

## 3. Branding

El branding se define a partir del logo encontrado en `imagenes/` ("AZ Arquitectura"): un icono de edificios/rascacielos estilizados en rojo guinda, acompañado del texto "ARQUITECTURA" en gris oscuro, sobre fondo blanco. El material promocional del negocio (flyer) refuerza esta identidad con fondo negro/antracita y acentos en rojo.

### Paleta de colores (HEX)

| Uso | Color | HEX |
|---|---|---|
| Color primario / marca (rojo guinda) | 🟥 | `#7A1F2B` |
| Fondo oscuro / secciones premium (negro antracita) | ⬛ | `#1A1A1A` |
| Color neutro / soporte (gris concreto) | ⬜ | `#58585B` |
| Fondo base / contraste (blanco) | ⬜ | `#FFFFFF` |

### Tipografía sugerida

- **Títulos:** Montserrat (Bold / Semibold).
- **Cuerpo de texto:** Inter.

### Identidad visual

Identidad seria y técnica (rubro construcción), pero llevada a un tratamiento visual **premium, elegante y minimalista** (ver sección 4). El rojo guinda del logo debe usarse como acento de marca (CTAs, detalles, hover states), no como color dominante de fondo.

---

## 4. Estilo visual obligatorio

El sitio debe transmitir un estilo:

- **Premium, enterprise y corporativo de marca.**
- **Nivel big tech:** elegante y a la vez minimalista.

---

## 5. Efectos y animaciones requeridos

- Efectos visuales y animaciones al hacer scroll.
- Pantalla de carga (**preloader**) con spinner + logo del negocio.
- Animaciones en el título del hero: efecto máquina de escribir, cambio de color en las letras u otros efectos tipográficos.

---

## 6. Instrucciones sobre assets

- El logo está en `imagenes/` pero **viene con fondo**: se debe remover el fondo antes de usarlo en el sitio.
- Las imágenes disponibles en `imagenes/` corresponden a fotos de trabajo/equipo real del negocio (andamios, herramientas, obras); usarlas como material visual de apoyo donde la plantilla lo permita.

---

## 7. Nota para el desarrollador

Este README es un punto de partida, no un documento cerrado. Se puede **iterar sobre el proyecto usando Claude**, dándole instrucciones las veces que sea necesario hasta lograr el resultado deseado.

---

## 8. Checklist de tareas

- [ ] Revisar el prompt inicial ya entregado y adaptar la plantilla base al negocio.
- [ ] Remover el fondo del logo antes de integrarlo al sitio.
- [ ] Aplicar la paleta de colores definida (`#7A1F2B`, `#1A1A1A`, `#58585B`, `#FFFFFF`).
- [ ] Aplicar la tipografía sugerida (Montserrat / Inter).
- [ ] Implementar preloader con spinner + logo.
- [ ] Implementar animación de escritura/tipografía en el título del hero.
- [ ] Implementar animaciones y efectos de scroll en el resto de la página.
- [ ] Incluir teléfono, y enlace a Facebook en los puntos de contacto de la plantilla.
- [ ] Integrar las imágenes de `imagenes/` como soporte visual donde aplique.
- [ ] Validar el resultado en escritorio y móvil.
- [ ] Iterar con Claude sobre el resultado hasta cumplir el estándar premium/enterprise solicitado.
