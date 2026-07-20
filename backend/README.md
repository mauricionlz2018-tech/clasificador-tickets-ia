# Clasificador de Tickets de Soporte con IA

Pegas el texto de un ticket de soporte técnico y la IA lo clasifica en
categoría, prioridad, área asignada y sugiere una respuesta — el tipo de
triage que hace un analista de mesa de servicio Nivel 2, pero en segundos.

## Problema que resuelve

Las mesas de servicio (Softtek, HCL, TCS, NEORIS, etc.) reciben cientos de
tickets al día. Clasificarlos manualmente (categoría, prioridad, a quién se
le asigna) consume tiempo de analistas que podría dedicarse a resolver, no a
triage. Este proyecto automatiza esa primera clasificación.

## Arquitectura

- **Frontend**: v0 (Next.js + Tailwind)
- **Backend**: Python + FastAPI — un solo endpoint que recibe texto y regresa JSON clasificado
- **IA**: Gemini 3.5 Flash — prompt diseñado para simular el criterio de un analista Nivel 2
- **BD**: PostgreSQL, opcional, para historial

## Cómo correrlo

```bash
pip install -r requirements.txt
export GEMINI_API_KEY="tu_key_gratis"
uvicorn main:app --reload
```

El backend queda en `http://localhost:8000`. Endpoint: `POST /clasificar`,
recibe JSON `{"texto_ticket": "..."}`.

Puedes usar la misma API key de Gemini que ya tienes del proyecto Conciliador.

## Prompt para generar el frontend en v0

> Crea un dashboard llamado "Clasificador de Tickets de Soporte con IA" en Next.js con Tailwind, mismo estilo visual que un dashboard de mesa de ayuda (helpdesk). Layout con sidebar izquierdo (menú: "Clasificar", "Historial"), header con badge "Powered by Gemini AI". Colores: azul marino #1E3A5F primario, y colores de prioridad: rojo #DC2626 para P1-Crítica, naranja #F59E0B para P2-Alta, amarillo #EAB308 para P3-Media, gris #6B7280 para P4-Baja.
>
> Contenido: un textarea grande con placeholder "Pega aquí el texto del ticket..." y un botón "Clasificar con IA" (deshabilitado si el textarea está vacío). Al hacer clic, hace POST con fetch a la variable de entorno NEXT_PUBLIC_API_URL + "/clasificar" enviando JSON {"texto_ticket": valor_del_textarea}, header Content-Type application/json.
>
> Mientras carga, muestra un loader con texto "Analizando ticket...".
>
> Resultado: 4 tarjetas en fila mostrando Categoría, Prioridad (con badge de color según el nivel), Área Asignada, y debajo una tarjeta con la Respuesta Sugerida y otra con la Justificación. Todo con animación de aparición suave.
>
> Maneja errores con un toast rojo si la petición falla.

## Tickets de prueba

Ve el archivo `tickets_prueba.md` — trae 3 ejemplos con distinto nivel de
urgencia para probar que el clasificador distingue bien los casos.

## Para tu portafolio de GitHub

Nombra el repo `ticket-classifier-ia` con tags: `itsm`, `helpdesk`,
`fastapi`, `gemini-ai`. En el README menciona que reutilizaste la misma
arquitectura backend que en tu proyecto de conciliación bancaria — eso
demuestra que sabes construir un patrón reutilizable, no solo copiar/pegar
un demo suelto.
