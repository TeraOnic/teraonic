import { motion } from "framer-motion";
import { hoverScale } from "../../utils/motion";

export default function PrimaryBtn({ text, onClick, icon: Icon, className = "" }) {
  return (
    <motion.button
      variants={hoverScale}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`bg-secondary text-white rounded-xl text-sm font-poppins hover:bg-secondary/90 hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${className || "p-4 w-44"}`}
    >
      {Icon && <Icon size={18} className="shrink-0" />}
      {text}
    </motion.button>
  );
}