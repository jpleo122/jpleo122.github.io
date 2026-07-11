import type { ReactNode } from 'react'
import ParticlesBackground from './ParticlesBackground'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ParticlesBackground />
      <main className="relative grid min-h-screen place-items-center p-8">
        <div className="w-full max-w-[60rem] rounded-2xl border border-white/[0.08] bg-[#0d1117]/60 p-[clamp(1.5rem,5vw,3rem)] backdrop-blur-[5px]">
          {children}
        </div>
      </main>
    </>
  )
}
