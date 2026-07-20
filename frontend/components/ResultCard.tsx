import { ReactNode } from 'react'

interface ResultCardProps {
  title: string
  children: ReactNode
  animationClass?: string
  icon?: ReactNode
}

export default function ResultCard({ title, children, animationClass = '', icon }: ResultCardProps) {
  return (
    <div
      className={`bg-card rounded-xl border p-5 shadow-sm ${animationClass}`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
      </div>
      <div className="text-foreground">{children}</div>
    </div>
  )
}
