import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Viral Video Ideas Generator',
  description: 'Generate viral YouTube video ideas with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --background: 0 0% 3.6%;
            --foreground: 0 0% 98%;
            --card: 0 0% 9.8%;
            --card-foreground: 0 0% 98%;
            --popover: 0 0% 9.8%;
            --popover-foreground: 0 0% 98%;
            --muted: 0 0% 46.1%;
            --muted-foreground: 0 0% 63.9%;
            --accent: 262.1 80% 50.6%;
            --accent-foreground: 210 40% 96%;
            --destructive: 0 84.2% 60.2%;
            --destructive-foreground: 210 40% 96%;
            --border: 217.2 32.6% 17.5%;
            --input: 217.2 32.6% 17.5%;
            --primary: 262.1 80% 50.6%;
            --primary-foreground: 210 40% 96%;
            --secondary: 217.2 32.6% 17.5%;
            --secondary-foreground: 0 0% 98%;
            --ring: 262.1 80% 50.6%;
            --radius: 0.5rem;
          }
        `}} />
      </head>
      <body className="bg-background text-foreground antialiased">
        <div className="relative min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  )
}
