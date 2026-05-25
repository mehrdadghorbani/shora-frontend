import { Bell, LogOut, MapPin, Settings, User } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface HomeHeaderProps {
  firstName: string
  villageName?: string
  settingsTo?: string
  messagesTo?: string
  unreadMessagesCount?: number
}

function HeaderIconLink({
  to,
  ariaLabel,
  children,
}: {
  to: string
  ariaLabel: string
  children: React.ReactNode
}) {
  return (
    <Link
      to={to}
      className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/60 text-text-muted hover:text-primary"
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  )
}

export function HomeHeader({
  firstName,
  villageName = 'شورای اسلامی روستا',
  settingsTo,
  messagesTo,
  unreadMessagesCount = 0,
}: HomeHeaderProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="relative overflow-hidden bg-primary-light pb-6">
      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">
        <rect fill="#D4E8E2" width="400" height="180" />
        <ellipse cx="80" cy="140" rx="100" ry="40" fill="#B8D9CF" />
        <ellipse cx="280" cy="130" rx="120" ry="45" fill="#A8D0C4" />
        <ellipse cx="200" cy="150" rx="90" ry="35" fill="#C5E4DA" />
        <rect x="60" y="100" width="20" height="25" rx="2" fill="#8BB8A8" opacity="0.7" />
        <rect x="90" y="95" width="18" height="30" rx="2" fill="#7AAD9C" opacity="0.7" />
        <rect x="280" y="105" width="22" height="22" rx="2" fill="#8BB8A8" opacity="0.7" />
        <circle cx="150" cy="90" r="18" fill="#6BA392" opacity="0.5" />
        <circle cx="320" cy="85" r="22" fill="#6BA392" opacity="0.5" />
        <circle cx="240" cy="95" r="15" fill="#7AAD9C" opacity="0.5" />
      </svg>

      <div className="relative px-4 pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-bold text-text">سلام، {firstName}</h1>
            <p className="mt-0.5 flex items-center gap-1 text-[13px] text-text-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
              {villageName}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {settingsTo && (
              <HeaderIconLink to={settingsTo} ariaLabel="تنظیمات شورا">
                <Settings className="h-5 w-5" />
              </HeaderIconLink>
            )}
            {messagesTo && (
              <HeaderIconLink to={messagesTo} ariaLabel="پیام‌های شورا">
                <Bell className="h-5 w-5" />
                {unreadMessagesCount > 0 && (
                  <span className="absolute -end-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
                    {unreadMessagesCount > 99 ? '99+' : unreadMessagesCount}
                  </span>
                )}
              </HeaderIconLink>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/60 text-text-muted hover:text-danger"
              aria-label="خروج"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <svg className="absolute -bottom-px w-full" viewBox="0 0 400 30" preserveAspectRatio="none">
        <path d="M0,30 Q200,0 400,30 L400,30 L0,30 Z" fill="#F5F7FA" />
      </svg>
    </div>
  )
}