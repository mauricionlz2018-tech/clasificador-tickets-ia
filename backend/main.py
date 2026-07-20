"""
Clasificador de Tickets de Soporte con IA
Portfolio project - reutiliza el mismo patrón del Conciliador Bancario

Flujo:
1. El usuario pega el texto de un ticket de soporte
2. Gemini lo clasifica: categoría, prioridad, área asignada, respuesta sugerida
3. Se guarda en PostgreSQL para historial (opcional)

Cómo correrlo local:
    pip install -r requirements.txt
    export GEMINI_API_KEY="tu_key_gratis_de_aistudio.google.com"
    uvicorn main:app --reload
"""

import os
import json
from google import genai
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import psycopg2
from psycopg2.extras import Json

# ---------- Config ----------
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
DATABASE_URL = os.environ.get("DATABASE_URL", "")
GEMINI_MODEL = "gemini-3.5-flash"

client = genai.Client(api_key=GEMINI_API_KEY)

app = FastAPI(title="Clasificador de Tickets de Soporte con IA")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class TicketRequest(BaseModel):
    texto_ticket: str


# ---------- Llamada a la IA ----------
def clasificar_con_ia(texto_ticket: str) -> dict:
    prompt = f"""
Eres un analista de mesa de servicio (Help Desk) Nivel 2 con experiencia
clasificando tickets de soporte técnico.

TICKET DEL USUARIO:
{texto_ticket}

Responde SOLO con un JSON válido (sin texto extra, sin markdown) con esta forma exacta:
{{
  "categoria": "Hardware | Software | Redes | Accesos | Otro",
  "prioridad": "P1 - Crítica | P2 - Alta | P3 - Media | P4 - Baja",
  "area_asignada": "Soporte en Sitio | Soporte Remoto | Infraestructura | Seguridad",
  "respuesta_sugerida": "una respuesta breve y profesional para el usuario, 1-2 oraciones",
  "justificacion": "por qué se clasificó así, 1 oración"
}}
"""
    response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
    texto_respuesta = response.text.strip()
    texto_respuesta = texto_respuesta.replace("```json", "").replace("```", "").strip()

    try:
        return json.loads(texto_respuesta)
    except json.JSONDecodeError:
        return {"error": "La IA no devolvió JSON válido", "raw": texto_respuesta}


# ---------- Base de datos ----------
def guardar_resultado(texto_ticket: str, resultado: dict):
    if not DATABASE_URL:
        return
    conn = psycopg2.connect(DATABASE_URL)
    cur = conn.cursor()
    cur.execute(
        """
        INSERT INTO tickets_clasificados (texto_ticket, resultado_ia, fecha)
        VALUES (%s, %s, %s)
        """,
        (texto_ticket, Json(resultado), datetime.utcnow()),
    )
    conn.commit()
    cur.close()
    conn.close()


# ---------- Endpoints ----------
@app.post("/clasificar")
async def clasificar(payload: TicketRequest):
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=500, detail="Falta configurar GEMINI_API_KEY")

    resultado = clasificar_con_ia(payload.texto_ticket)
    guardar_resultado(payload.texto_ticket, resultado)

    return resultado


@app.get("/")
def health():
    return {"status": "ok", "servicio": "Clasificador de Tickets de Soporte con IA"}