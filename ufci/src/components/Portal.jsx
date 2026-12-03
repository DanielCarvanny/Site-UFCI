import {motion, useTransform} from "motion/react";

export default function Portal({p}){
    const scale = useTransform(p, (v) => 60**Math.min(Math.max((v-0.1) / 0.23, 0), 1));
    const opacity = useTransform(p, [0.28, 0.34], [1, 0]);

    return(
        <motion.div style={{opacity}} className="absolute inset-0 flex items-end justify-center bg-[#010e22] pb-[12vh] mix-blend-multiply">
            <motion.p style={{scale}} className="origin-[95.6%_52%] text-[30vw] leading-[0.8] font-bold tracking-[-0.06em] text-white">
                UFCI
            </motion.p>
        </motion.div>
    );
}