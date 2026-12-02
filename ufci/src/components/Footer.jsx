export default function Footer(){
    return(
        <footer className="bg-[#010322] px-[5%] py-14 text-slate-400">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row">
                <div>
                    <p className="text-3xl font-bold text-white">UFCI</p>
                    <p className="mt-2 text-sm">Universidade Federal de Ciência e Inovação do Rio de Janeiro</p>
                </div>
                <a href="#inicio" className="hover:text-white">
                    Voltar ao topo ↑
                </a>
            </div>
        </footer>
    );
}