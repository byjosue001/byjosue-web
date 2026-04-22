import Link from "next/link"

export default function Home() {
  return (
    <main 
      className="min-h-screen flex flex-col items-center justify-center px-6 animate-fade-in-slow bg-[#050505] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/20 to-transparent"
    >
      <span className="font-mono text-[10px] tracking-[0.4em] text-neutral-700 uppercase mb-8">
        [ SISTEMA INICIADO // REGISTRO VIVO ]
      </span>

      <div className="relative flex flex-col items-center group cursor-default">
        <h1 className="font-sans font-light text-base md:text-lg lg:text-xl text-neutral-500 text-center max-w-2xl leading-relaxed tracking-[0.25em] lowercase group-hover:text-neutral-200 transition-colors duration-1000">
          un espacio donde la tecnología no es un escape, sino un espejo.
        </h1>
        
        <div 
          aria-hidden="true"
          className="mt-3 font-sans font-light text-base md:text-lg lg:text-xl text-center max-w-2xl leading-relaxed tracking-[0.25em] lowercase select-none pointer-events-none text-neutral-700 group-hover:text-neutral-500 transition-colors duration-1000"
          style={{
            transform: 'scaleY(-1)',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 50%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 50%)',
          }}
        >
          un espacio donde la tecnología no es un escape, sino un espejo.
        </div>
      </div>

      <Link 
        href="/blog" 
        className="mt-16 font-mono text-xs text-neutral-600 hover:text-neutral-300 transition-colors duration-700 group relative"
      >
        entrar al archivo →
        <span className="absolute left-0 -bottom-1 w-full h-px bg-neutral-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
      </Link>
    </main>
  )
}
