import './globals.css'

export const metadata = {
  title: 'StyleCut - Sistema de Reservas',
  description: 'Reserva tu cita en la peluquería de forma rápida y sencilla',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
