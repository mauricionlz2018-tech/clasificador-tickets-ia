import { Ticket } from 'lucide-react'

interface HeaderProps {
  title: string
}

export default function Header({ title }: HeaderProps) {
  return (
    <header
      className="h-14 flex items-center px-6 border-b flex-shrink-0"
      style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2">
        <Ticket className="w-5 h-5" style={{ color: 'var(--primary)' }} />
        <h1 className="text-base font-semibold text-foreground">{title}</h1>
      </div>
    </header>
  )
}
