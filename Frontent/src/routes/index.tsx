import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('admin_token')

      throw redirect({
        to: token ? '/dashboard' : '/auth',
      })
    }

    throw redirect({
      to: '/auth',
    })
  },
})
