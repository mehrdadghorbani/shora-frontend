interface FormErrorBannerProps {
  message: string | null
  show?: boolean
}

export function FormErrorBanner({ message, show = true }: FormErrorBannerProps) {
  if (!show || !message) return null

  return (
    <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger" role="alert">
      {message}
    </p>
  )
}
