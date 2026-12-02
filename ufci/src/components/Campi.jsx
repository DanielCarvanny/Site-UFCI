import CampusCard from "./CampusCard";
import { campi } from "@/data"

export default function Campi(){
    return(
        <section id="campi" className="bg-white px-[5%] py-28">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-6xl font-semibold tracking-tighter text-[#102a40]">
                    Nossos campi.
                </h2>
                <p className="mt-3 text-lg text-slate-500">
                    A UFCI por todo o estado do Rio.
                </p>
                <div className="mt-14 grid gap-8 md:grid-cols-3">
                    {campi.map((c) =>(
                        <CampusCard key={c.nome} {...c}/>
                    ))}
                </div>
            </div>
        </section>
    )
}