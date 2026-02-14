import './globals.css'
import AuthProvider from '@/components/AuthProvider'

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'AI Learning Platform',
  description: 'Learn anything with AI-powered content generation',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
