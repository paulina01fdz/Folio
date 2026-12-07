import type { Collaborator } from '@/shared/types'

interface AvatarStackProps {
  collaborators: Collaborator[]
  className?: string
}

export function AvatarStack({ collaborators, className = '' }: AvatarStackProps) {
  return (
    <div className={`flex -space-x-2 ${className}`} aria-label="Equipo del proyecto">
      {collaborators.map((person) => (
        <span
          key={person.id}
          title={`${person.name} · ${person.role}`}
          className="grid h-6 w-6 place-items-center rounded-full border border-[var(--bg)] text-[9px] font-semibold text-white/90 ring-1 ring-white/10"
          style={{ background: person.color }}
        >
          {person.initials}
        </span>
      ))}
    </div>
  )
}
