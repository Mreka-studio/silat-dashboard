import type { MemberCategory } from '@/models/types'

interface MemberAvatarProps {
  fullName: string
  avatarUrl?: string
  category?: MemberCategory
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_MAP = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-12 w-12 text-sm',
  xl: 'h-20 w-20 text-lg',
}

export function MemberAvatar({
  fullName,
  avatarUrl,
  category = 'Pesilat',
  size = 'md',
  className = '',
}: MemberAvatarProps) {
  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={`Gambar profil ${fullName}`}
        className={`shrink-0 rounded-full object-cover ring-2 ring-red-200/80 dark:ring-red-400/30 ${SIZE_MAP[size]} ${className}`}
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-bold ${
        category === 'Jurulatih'
          ? 'bg-[#18181B] text-red-200 dark:bg-red-200 dark:text-[#18181B]'
          : 'bg-red-100/85 text-red-800 dark:bg-red-500/20 dark:text-red-200'
      } ${SIZE_MAP[size]} ${className}`}
    >
      {initials || '?'}
    </div>
  )
}
