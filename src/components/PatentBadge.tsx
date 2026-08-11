interface PatentBadgeProps {
  variant?: 'light' | 'dark'
  className?: string
}

export default function PatentBadge({ variant = 'dark', className = '' }: PatentBadgeProps) {
  const isDark = variant === 'dark'
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
        isDark
          ? 'border-white/20 bg-white/10 text-white backdrop-blur'
          : 'border-navy-900/10 bg-navy-900/5 text-navy-900'
      } ${className}`}
      title="Provisional patent filed with the USPTO on 07/15/2026"
    >
      <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
        <path
          d="M10 1.5 3 4.5v5c0 4.4 3 7.9 7 9 4-1.1 7-4.6 7-9v-5L10 1.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="m7 10 2 2 4-4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Patent Pending
    </div>
  )
}
