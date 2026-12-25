# 💖 Love Adventure

Plantilla web para sorprender a alguien especial con una aventura por misiones que termina en una propuesta. Cambias los textos, las fotos y el punto de encuentro en un solo archivo y la publicas.

Primero la hice para una propuesta real; esta versión trae solo contenido de ejemplo, para que cualquiera pueda hacer la suya.

## Cómo funciona

1. **Nuestros momentos:** una pregunta que solo ustedes dos saben.
2. **Recuerdos:** tres fotos en cartas que se voltean.
3. **Promesas:** la persona elige las que más significan para ella.
4. **El destino:** un mapa y el GPS la guían al punto de encuentro.
5. **Misión final:** la gran pregunta, cuando tú das el paso desde el monitor.

Tú sigues el avance en `/monitor` y decides cuándo aparece el final.

## Empezar

Necesitas Node.js 20 o superior.

```bash
git clone https://github.com/MigueMercedes/love-adventure-template
cd love-adventure-template
npm install
npm run dev
```

Abre `http://localhost:3000`, y el monitor en `http://localhost:3000/monitor`.

## Hazla tuya

1. Edita [`love.config.ts`](love.config.ts): nombre, pregunta, opciones, mensajes, coordenadas y la propuesta.
2. Pon tus fotos en `public/memories/` y cambia sus rutas en ese mismo archivo.
3. Crea `.env.local` con `NEXT_PUBLIC_MONITOR_PASSWORD=...`. Sin ella, la clave del monitor es `1234`.
4. Antes del día real, cambia `testMode` a `false` y prueba en el lugar, con el celular.

## Privacidad

- Tus fotos y coordenadas quedan en el repositorio. **Si personalizas la plantilla, usa un repositorio privado.**
- La clave del monitor solo oculta la pantalla: no protege los datos. Quien conozca la dirección del sitio puede leer la última ubicación en `/api/socket`. Publícalo solo durante el evento y bórralo después.
- El avance vive en la memoria del servidor. En un servicio serverless puede perderse entre peticiones; pruébalo donde lo vayas a publicar.

## Tecnologías

Next.js 15, React 19, TypeScript, Tailwind CSS, Leaflet con OpenStreetMap y la API de geolocalización del navegador.

## Licencia

[MIT](LICENSE)
