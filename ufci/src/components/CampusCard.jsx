import { Card, CardContent } from "./ui/card";

export default function CampusCard({nome, regiao, foto}){
    return(
        <Card className="group gap-0 overflow-hidden rounded-2xl border-0 pt-0 shadow-lg">
            <div className="h-72 overflow-hidden">
                <img src={foto} alt={nome} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
            </div>
            <CardContent className="pt-6">
                <p className="text-4xl font-semibold tracking-tighter text-[#102a40]">
                    {nome}
                </p>
                <p className="mt-1 text-slate-500">
                    {regiao}
                </p>
            </CardContent>
        </Card>
    );
}