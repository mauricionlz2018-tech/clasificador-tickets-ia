interface PriorityBadgeProps {
  priority: string
}

function getPriorityStyle(priority: string): { bg: string; text: string; border: string; label: string } {
  const p = priority.toUpperCase()

  if (p.includes('P1') || p.includes('CRITI')) {
    return {
      bg: '#FEF2F2',
      text: '#DC2626',
      border: '#FECACA',
      label: 'P1 - Critica',
    }
  }
  if (p.includes('P2') || p.includes('ALTA')) {
    return {
      bg: '#FFFBEB',
      text: '#D97706',
      border: '#FDE68A',
      label: 'P2 - Alta',
    }
  }
  if (p.includes('P3') || p.includes('MEDIA')) {
    return {
      bg: '#FEFCE8',
      text: '#A16207',
      border: '#FEF08A',
      label: 'P3 - Media',
    }
  }
  // P4 / Baja or default
  return {
    bg: '#F9FAFB',
    text: '#6B7280',
    border: '#E5E7EB',
    label: 'P4 - Baja',
  }
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const style = getPriorityStyle(priority)
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border"
      style={{
        backgroundColor: style.bg,
        color: style.text,
        borderColor: style.border,
      }}
    >
      {priority || style.label}
    </span>
  )
}
