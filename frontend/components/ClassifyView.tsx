'use client'

import { useState, useCallback } from 'react'
import { Loader2, Sparkles, Tag, Users, AlertTriangle, MessageSquareQuote, FileText } from 'lucide-react'
import PriorityBadge from './PriorityBadge'
import ResultCard from './ResultCard'
import Toast from './Toast'

interface ClassificationResult {
  categoria: string
  prioridad: string
  area_asignada: string
  respuesta_sugerida: string
  justificacion: string
}

export default function ClassifyView() {
  const [ticketText, setTicketText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ClassificationResult | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [resultKey, setResultKey] = useState(0)

  const handleClassify = useCallback(async () => {
    if (!ticketText.trim()) return

    setLoading(true)
    setResult(null)

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${apiUrl}/clasificar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto_ticket: ticketText }),
      })

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`)
      }

      const data: ClassificationResult = await response.json()
      setResult(data)
      setResultKey((k) => k + 1)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error desconocido al conectar con la API.'
      setErrorMessage(`No se pudo clasificar el ticket. ${msg}`)
    } finally {
      setLoading(false)
    }
  }, [ticketText])

  const isDisabled = !ticketText.trim() || loading

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Toast */}
      {errorMessage && (
        <Toast message={errorMessage} onClose={() => setErrorMessage(null)} />
      )}

      {/* Input section */}
      <section
        className="bg-card rounded-xl border shadow-sm p-6"
        style={{ borderColor: 'var(--border)' }}
        aria-label="Formulario de clasificacion de ticket"
      >
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5" style={{ color: 'var(--primary)' }} />
          <h2 className="text-base font-semibold text-foreground">Texto del Ticket</h2>
        </div>

        <textarea
          value={ticketText}
          onChange={(e) => setTicketText(e.target.value)}
          placeholder="Pega aqui el texto del ticket..."
          rows={8}
          className="w-full resize-none rounded-lg border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground bg-muted focus:outline-none focus:ring-2 transition-shadow leading-relaxed"
          style={{
            borderColor: 'var(--border)',
            '--tw-ring-color': 'var(--primary)',
          } as React.CSSProperties}
          aria-label="Texto del ticket de soporte"
          disabled={loading}
        />

        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-muted-foreground">
            {ticketText.length > 0 ? `${ticketText.length} caracteres` : 'Sin contenido'}
          </p>
          <button
            onClick={handleClassify}
            disabled={isDisabled}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: isDisabled ? 'var(--muted-foreground)' : 'var(--primary)',
            }}
            onMouseEnter={(e) => {
              if (!isDisabled) {
                ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#2C5282'
              }
            }}
            onMouseLeave={(e) => {
              if (!isDisabled) {
                ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--primary)'
              }
            }}
            aria-label="Clasificar ticket con IA"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {loading ? 'Analizando...' : 'Clasificar con IA'}
          </button>
        </div>
      </section>

      {/* Loading state */}
      {loading && (
        <div
          className="bg-card rounded-xl border shadow-sm p-8 flex flex-col items-center gap-4 animate-fade-in-up"
          style={{ borderColor: 'var(--border)' }}
          role="status"
          aria-live="polite"
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#EFF6FF' }}
          >
            <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'var(--primary)' }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">Analizando ticket...</p>
            <p className="text-xs text-muted-foreground mt-1">
              La IA esta procesando y clasificando el contenido
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <section key={resultKey} aria-label="Resultado de clasificacion">
          {/* 4 stat cards */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <ResultCard
              title="Categoria"
              icon={<Tag className="w-4 h-4" />}
              animationClass="animate-fade-in-up-delay-1"
            >
              <p className="text-base font-semibold text-foreground mt-1">{result.categoria}</p>
            </ResultCard>

            <ResultCard
              title="Prioridad"
              icon={<AlertTriangle className="w-4 h-4" />}
              animationClass="animate-fade-in-up-delay-2"
            >
              <div className="mt-1">
                <PriorityBadge priority={result.prioridad} />
              </div>
            </ResultCard>

            <ResultCard
              title="Area Asignada"
              icon={<Users className="w-4 h-4" />}
              animationClass="animate-fade-in-up-delay-3 col-span-2"
            >
              <p className="text-base font-semibold text-foreground mt-1">{result.area_asignada}</p>
            </ResultCard>
          </div>

          {/* Response & Justification */}
          <div className="flex flex-col gap-4">
            <ResultCard
              title="Respuesta Sugerida"
              icon={<MessageSquareQuote className="w-4 h-4" />}
              animationClass="animate-fade-in-up-delay-4"
            >
              <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap mt-1">
                {result.respuesta_sugerida}
              </p>
            </ResultCard>

            <ResultCard
              title="Justificacion"
              icon={<FileText className="w-4 h-4" />}
              animationClass="animate-fade-in-up-delay-5"
            >
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap mt-1">
                {result.justificacion}
              </p>
            </ResultCard>
          </div>
        </section>
      )}
    </div>
  )
}
