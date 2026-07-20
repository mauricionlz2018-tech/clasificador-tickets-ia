'use client'

import { BotMessageSquare, ClipboardList, History } from 'lucide-react'

interface SidebarProps {
  activeView: 'classify' | 'history'
  onNavigate: (view: 'classify' | 'history') => void
}

const navItems = [
  {
    id: 'classify' as const,
    label: 'Clasificar',
    icon: BotMessageSquare,
  },
  {
    id: 'history' as const,
    label: 'Historial',
    icon: History,
  },
]

export default function Sidebar({ activeView, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 flex-shrink-0 flex flex-col h-full" style={{ backgroundColor: 'var(--sidebar-bg)' }}>
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
          <ClipboardList className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-white font-semibold text-sm leading-tight">Soporte IA</p>
          <p className="text-white/50 text-xs">Mesa de Ayuda</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Navegación principal">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-wider px-3 pb-2">
          Menu
        </p>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-white/30 text-xs">v1.0.0</p>
      </div>
    </aside>
  )
}
