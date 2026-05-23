export function parseFundParam(value: string | null): 'all' | 'place' | 'mosque' {
  if (value === 'place' || value === 'mosque') return value
  return 'all'
}

export function homeBackPath(from: string | null, role: 'council' | 'household'): string {
  if (from === 'home') return role === 'council' ? '/council' : '/'
  return role === 'council' ? '/council' : '/reports'
}
