import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden relative">

      <Navbar />

      {/* Glow Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-violet-600/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-fuchsia-600/20 blur-3xl rounded-full"></div>

      {/* Hero Section */}
      <div className="min-h-screen flex flex-col justify-center items-center text-center px-5">
        
        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-8xl font-black leading-tight"
        >
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-500 bg-clip-text text-transparent">
            Searching
          </span>

          <br />

          Algorithm Visualizer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-gray-400 text-xl max-w-3xl leading-relaxed"
        >
          Learn searching algorithms through smooth visualization,
          step-by-step simulation, and modern interactive UI.
        </motion.p>

        <motion.button
  onClick={() => navigate("/linear")}
  whileHover={{ scale: 1.08 }}
  whileTap={{ scale: 0.95 }}
  className="
    mt-12 px-10 py-5
    rounded-2xl
    bg-violet-600
    text-xl font-bold
    shadow-premium
    hover:bg-violet-500
    transition-all duration-300
  "
>
  Start Visualizing
</motion.button>
      </div>
      <Footer />
    </div>
  );
}