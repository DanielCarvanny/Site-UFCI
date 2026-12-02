import { motion, useTransform } from "motion/react";

export default function Abertura({p}){
    const opacity= useTransform(p, [0.07, 0.15], [1, 0]);
    const y = useTransform(p, [0, 0.16], [0, -45]);

    return(
        <motion.div style={{opacity, y}} className="pointer-events-none absolute inset-0 text-center text-white">
            <p className="absolute inset-x-[5%] top-[15%] text-lg font-medium text-slate-300">
                Universidade Federal de Ciência e Inovação do Rio de Janeiro
            </p>
            <h1 className="absolute inset-x-0 top-[20%] text-6xl font-semibold tracking-tighter md:text-8xl">
                Rio de Janeiro.
            </h1>
            <p className="absolute inset-x-0 bottom-5 animate-bounce text-sm text-slate-400">
                Role para chegar ↓
            </p>
        </motion.div>
    );
}