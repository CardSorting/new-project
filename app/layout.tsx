import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Instrument Fusion AI',
  description: 'Combine musical instruments with AI to create something magical',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}