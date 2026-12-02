import {Button} from "@/components/ui/button";

export default function Sobre(){
    return(
        <section id="sobre" className="bg-[#eef7fb px-[5%] py-28 text-[#102a40]">
            <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-[#00629b]">
                        UNIVERSIDADE FEDERAL DE CIÊNCIA E INOVAÇÃO
                    </p>
                    <h2 className="mt-6 text-7xl leading-none font-semibold tracking-tighter">
                        Rio de Janeiro.<br/> UFCI.
                    </h2>
                </div>
                <div className="flex flex-col justify-end gap-6 text-lg text-slate-600">
                    <p>
                        A Universidade Federal de Ciência e Inovação do Rio de Janeiro forma profissionais em engenharia, computação, administração e muito mais.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Button size="lg" onClick={() => (window.location.href = "#campi")}>
                            Conheça o campi
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}