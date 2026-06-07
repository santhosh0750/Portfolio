import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  title: 'Santhosh M — React & React Native Developer',
  description:
    'Portfolio of Santhosh M, a React & React Native Developer with 3.5+ years of experience building scalable web and mobile applications.',
  keywords: ['React', 'React Native', 'Vue.js', 'Redux', 'Firebase', 'AWS', 'Frontend Developer'],
  authors: [{ name: 'Santhosh M' }],
  openGraph: {
    title: 'Santhosh M — React & React Native Developer',
    description: 'Building scalable web and mobile applications with React, React Native, and Vue.js.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
