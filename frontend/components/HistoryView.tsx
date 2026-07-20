import { History, Info } from 'lucide-react'

export default function HistoryView() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 max-w-md mx-auto text-center">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: '#EFF6FF' }}
      >
        <History className="w-8 h-8" style={{ color: 'var(--primary)' }} />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-foreground">Historial de Clasificaciones</h2>
        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
          Aqui apareceran las clasificaciones anteriores cuando se integre el almacenamiento de historial.
        </p>
      </div>
      <div
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs text-muted-foreground border"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}
      >
        <Info className="w-3.5 h-3.5 flex-shrink-0" />
        <span>Proximamente disponible</span>
      </div>
    </div>
  )
}
