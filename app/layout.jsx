import './globals.css'

export const metadata = {
  title: 'Auto Mobile - Vehicle Price Checker',
  description: 'Check on-road prices for vehicles across different cities in India',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

