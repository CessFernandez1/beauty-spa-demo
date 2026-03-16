# Beauty Salon Template

Plantilla multi-página para salón de belleza / estudio estético. Diseño elegante, moderno y femenino, adaptable a salones de uñas, pestañas, spa, cabello y clínicas de skincare.

## Estructura

```
/beauty-salon-template
├── index.html      # Home: hero, servicios, equipo, testimonios, horarios
├── services.html   # Servicios detallados
├── gallery.html   # Galería de trabajos
├── team.html      # Equipo / especialistas
├── contact.html   # Formulario de reserva, horarios, mapa
├── css/styles.css # Estilos custom (paleta, animaciones)
├── js/main.js     # Navbar, carousel, slider, formulario WhatsApp
└── images/        # Sustituir por tus imágenes
```

## Cómo personalizar

- **Número de WhatsApp:** En `js/main.js`, variable `CONFIG.whatsappNumber` (solo números, con código de país, ej. `34600123456`).
- **Imágenes:** Sustituir URLs de placehold.co por rutas a tus archivos en `images/` (hero, servicios, galería, equipo).
- **Servicios y precios:** Editar textos y precios en `index.html` y `services.html`.
- **Equipo:** Nombre, especialidad, bio y redes en `index.html` (preview) y `team.html`.
- **Contacto:** Dirección, teléfono, email y enlaces sociales en `index.html`, `contact.html` y el JSON-LD del footer de `index.html`.
- **Mapa:** En `contact.html`, reemplazar el `src` del iframe por tu enlace de Google Maps (Insertar → Compartir → Insertar un mapa).

## Tecnologías

- HTML5
- Tailwind CSS (CDN)
- JavaScript vanilla
- Diseño mobile-first y responsive

## Colores (CSS)

- Fondo: `#FFF8F3`
- Rosa acento: `#E8B4B8`
- Beige: `#F3E1D9`
- Dorado: `#D4AF37`
- Texto: `#2C2C2C`

## Ejecutar

Abrir `index.html` en el navegador o usar un servidor local (ej. `npx serve .`).
