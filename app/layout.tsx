import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RxPredict — Prescription Refill Predictor',
  description: 'Predict prescription refill dates for smarter pharmacy inventory management. Reduce stockouts and optimize ordering with AI-powered analytics.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="913a003d-d43b-484a-a5f2-144109e8ba77"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
