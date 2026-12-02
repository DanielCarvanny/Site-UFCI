export default function Navbar(){
    return(
        <header className="fixed top-0 inset-x-0 z-50 bg-[#010e22]/70 text-white backdrop-blur-md">
            <nav className="flex h-16 items-center justify-between px-[5%]">
                <a href="#inicio" className="flex item-center gap-4">
                    <span className="text-2xl font-bold tracking-tight">UFCI</span>
                    <span className="hidden border-l border-white/20 pl-4 text-sm text-white/80 sm:block">Ciência e Inovação</span>
                </a>
                <div className="flex gap-8 text-sm text-white/70">
                    <a href="#sobre" className="transition hover:text-white">
                        A universidade
                    </a>
                    <a href="#campi" className="transition hover:text-white">
                        Campi ↓
                    </a>
                </div>
            </nav>
        </header>
    )
}