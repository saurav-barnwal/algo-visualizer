import { motion } from "framer-motion";

export default function ArrayBox({
  value,
  active,
  found,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      className={`
        w-20 h-20 rounded-2xl
        flex items-center justify-center
        text-2xl font-black
        transition-all duration-500
        
        ${
          found
            ? "bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.8)]"
            : active
            ? "bg-yellow-400 text-black shadow-[0_0_30px_rgba(250,204,21,0.8)]"
            : "bg-violet-600 shadow-premium"
        }
      `}
    >
      {value}
    </motion.div>
  );
}