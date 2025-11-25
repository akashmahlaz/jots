import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Dashboard - Punjab Tech',
  description: 'Administrative dashboard for project management and team operations.',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <main className="w-full">
        {children}
      </main>
    </div>
  )
}
