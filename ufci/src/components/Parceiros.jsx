import {parceiros} from "@/data";

export default function Parceiros(){
    return(
        <section className="bg-[#eef7fb] px-[5%] pb-20">
            <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-8 border-t border-[#102a40]/15 pt-12">
                {parceiros.map((n) =>(
                    <span key={n} className="text-3xl font-bold text-[#102a40]/40 transition hover:text-[#102a40]">
                        {n}
                    </span>
                ))}
            </div>
        </section>
    );
}