import '../styles/globals.css'

export const metadata = {
  title: 'Portfólio | Desenvolvedor Front-end',
  description: 'Portfólio One Page de desenvolvedor front-end com foco em sites para negócios locais e serviços de hardware.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
