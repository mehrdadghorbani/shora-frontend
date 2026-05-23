import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { BottomNav } from '../components/BottomNav'

export function MainLayout() {
  const { role } = useAuth()

  return (
    <div className="pb-20">
      <Outlet />
      {role && <BottomNav role={role} />}
    </div>
  )
}
