# Clasificador de Tickets de Soporte con IA

Pegas el texto de un ticket de soporte técnico y la IA lo clasifica en
segundos: categoría, prioridad, área asignada, una respuesta sugerida para
el usuario y la justificación de por qué se clasificó así — el tipo de
triage que normalmente hace un analista de mesa de servicio Nivel 1.

## Problema que resuelve

Las mesas de servicio (Softtek, HCL, TCS, NEORIS, Stefanini, entre otras)
reciben cientos de tickets al día. Antes de resolver cualquier problema,
alguien tiene que leer cada ticket y decidir: ¿de qué categoría es?, ¿qué
tan urgente es?, ¿a qué equipo se le asigna? Ese primer paso (triage) es
repetitivo y le quita tiempo al analista, que podría estar resolviendo en
vez de clasificando. Este proyecto automatiza esa primera clasificación.

## Cómo funciona

1. El usuario pega el texto de un ticket en un textarea
2. El frontend manda ese texto al backend
3. El backend arma un prompt para Gemini simulando el criterio de un
   analista de mesa de servicio Nivel 2
4. Gemini regresa un JSON estructurado con la clasificación completa
5. El frontend pinta el resultado en tarjetas: Categoría, Prioridad (con
   badge de color según urgencia), Área Asignada, Respuesta Sugerida y
   Justificación

## Arquitectura

- **Frontend**: Next.js + Tailwind (generado con v0, componente principal
  `ClassifyView.tsx`)
- **Backend**: Python + FastAPI — un solo endpoint (`POST /clasificar`) que
  recibe el texto del ticket y regresa el JSON clasificado
- **IA**: Gemini 3.5 Flash (Google AI Studio, capa gratuita) — prompt
  diseñado para forzar una salida JSON con las categorías, niveles de
  prioridad y áreas que usa una mesa de servicio real
- **BD**: PostgreSQL (opcional), para guardar historial de tickets
  clasificados

## Categorías y niveles que maneja

| Campo | Valores posibles |
|---|---|
| Categoría | Hardware, Software, Redes, Accesos, Otro |
| Prioridad | P1 - Crítica, P2 - Alta, P3 - Media, P4 - Baja |
| Área asignada | Soporte en Sitio, Soporte Remoto, Infraestructura, Seguridad |

## Cómo correrlo

**Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # en Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
set GEMINI_API_KEY=tu_key_gratis
uvicorn main:app --reload
```
Queda corriendo en `http://localhost:8000`.

**Frontend:**
```bash
cd frontend
pnpm install
```
Crea un archivo `.env.local` con:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```
Luego:
```bash
pnpm dev
```
Abre `http://localhost:3000`.

## Obtener tu API key gratis de Gemini

1. Entra a https://aistudio.google.com/app/apikey
2. Clic en "Create API key"
3. Capa gratuita: de sobra para pruebas y demos.
4. Nunca la compartas en capturas de pantalla ni la subas a GitHub — va en
   variable de entorno, y esa variable va en `.gitignore`.

## Tickets de prueba

El archivo `tickets_prueba.md` incluye 3 ejemplos con distinto nivel de
urgencia (uno crítico, uno de baja prioridad, uno de solicitud de accesos)
para probar que el clasificador distingue bien los casos.

## Ejemplo de resultado

Ticket de entrada:
> "Buenas tardes, cuando intento exportar el reporte mensual a PDF desde el
> sistema de nómina, me sale una pantalla en blanco. Ya lo intenté 3 veces.
> No es urgente, lo necesito para el viernes."

Resultado de la IA:
- **Categoría**: Software
- **Prioridad**: P4 - Baja
- **Área asignada**: Soporte Remoto
- **Respuesta sugerida**: "Buenas tardes. Hemos recibido su reporte sobre el
  inconveniente al exportar el reporte de nómina a PDF y procederemos a
  revisar la aplicación para solucionarlo antes del viernes."
- **Justificación**: "Se clasifica como Software al ser un fallo de
  aplicación, con prioridad Baja porque el usuario indica que no es urgente
  y tiene margen de tiempo, asignándose a Soporte Remoto para su resolución
  a distancia."

## Demo en video

[![Demo del Clasificador de Tickets](https://img.youtube.com/vi/al_CUic0TVI/0.jpg)](https://youtu.be/al_CUic0TVI)

## Próximos pasos / ideas de mejora

- Guardar historial real en PostgreSQL y mostrar un dashboard de tickets
  clasificados por día
- Permitir subir un CSV con varios tickets a la vez
- Agregar autenticación básica si se despliega en producción

## Stack relacionado

Este proyecto reutiliza el mismo patrón de arquitectura (FastAPI + Gemini +
Next.js) que [conciliador-bancario-ia](../conciliador-bancario-ia),
demostrando un enfoque reutilizable para automatizar procesos con IA, no
solo una demo aislada.