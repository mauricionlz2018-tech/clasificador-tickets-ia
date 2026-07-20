'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import ClassifyView from '@/components/ClassifyView'
import HistoryView from '@/components/HistoryView'

type View = 'classify' | 'history'

const VIEW_TITLES: Record<View, string> = {
  classify: 'Clasificar Ticket',
  history: 'Historial de Clasificaciones',
}

export default function Page() {
  const [activeView, setActiveView] = useState<View>('classify')

  return (
    <div className="flex h-screen overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header title={VIEW_TITLES[activeView]} />

        <main className="flex-1 overflow-y-auto p-6" role="main">
          {activeView === 'classify' && <ClassifyView />}
          {activeView === 'history' && <HistoryView />}
        </main>
      </div>
    </div>
  )
}
