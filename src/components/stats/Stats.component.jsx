import { motion } from "framer-motion";
import {
    LuUser,
    LuClipboardCheck,
    LuKeyRound,
    LuLifeBuoy,
} from "react-icons/lu";

export default function Stats() {
    const stats = [
        { icon: LuUser, value: "Talk to the founder", label: "You deal with him directly" },
        { icon: LuClipboardCheck, value: "You approve each step", label: "No surprises at launch" },
        { icon: LuKeyRound, value: "You own it", label: "Your code and domain" },
        { icon: LuLifeBuoy, value: "Support included", label: "Help after launch" },
    ];

    return (
        <section className="w-full bg-primary/5 py-14 md:py-20">
            <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.value}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex flex-col items-center"
                    >
                        <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-3 shadow-sm">
                            <stat.icon size={24} className="text-secondary" aria-hidden="true" />
                        </span>
                        <p className="text-xl md:text-[1.35rem] font-bold text-secondary mb-1.5 text-center leading-tight whitespace-nowrap">
                            {stat.value}
                        </p>
                        <p className="text-gray-600 font-medium text-center">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
