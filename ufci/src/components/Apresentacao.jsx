import { useRef } from "react";
import Cena from "./Cena";
import { useScroll } from "motion/react";
import { cenas, mensagens } from "@/data";
import Portal from "./Portal";
import Abertura from "./Abertura";
import Mensagem from "./Mensagem";

export default function Apresentacao(){
    const ref = useRef(null);
    const {scrollYProgress: p} = useScroll({target: ref, offset: ["start start", "end end"]});

    return(
        <section ref={ref} id="inicio" className="relative h- [540vh] bg-[#010e22]">
            <div className="sticky top-0 isolate h-screen overflow-hidden">
                {cenas.map((c) =>(
                    <Cena key={c.src} cena={c} p={p}/>
                ))}
                <Portal p={p}/>
                <Abertura p={p}/>
                {mensagens.map((m) => (
                    <Mensagem key={m.titulo} p={p} {...m}/>
                ))}
            </div>
        </section>
    );
}