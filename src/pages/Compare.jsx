import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
export default function Compare() {

  const comparison = [
    {
      title: "Time Complexity",
      linear: "O(n)",
      binary: "O(log n)",
    },

    {
      title: "Array Requirement",
      linear: "Unsorted Array",
      binary: "Sorted Array",
    },

    {
      title: "Speed",
      linear: "Slower",
      binary: "Faster",
    },

    {
      title: "Approach",
      linear: "Sequential Search",
      binary: "Divide & Conquer",
    },

    {
      title: "Efficiency",
      linear: "Less Efficient",
      binary: "Highly Efficient",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      <Navbar />

      <div className="pt-40 px-5 max-w-7xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-black text-center"
        >
          Algorithm Comparison
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-400 mt-6 text-xl"
        >
          Compare Linear Search and Binary Search visually
          and analytically.
        </motion.p>

        {/* Comparison Table */}
        <div className="mt-20 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">

          {/* Header */}
          <div className="grid grid-cols-3 bg-violet-600/20 border-b border-white/10">

            <div className="p-6 text-2xl font-black">
              Feature
            </div>

            <div className="p-6 text-2xl font-black text-center">
              Linear Search
            </div>

            <div className="p-6 text-2xl font-black text-center">
              Binary Search
            </div>
          </div>

          {/* Rows */}
          {comparison.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-3 border-b border-white/10 hover:bg-violet-500/10 hover:scale-[1.01] transition-all duration-300"
            >
              <div className="p-6 text-lg font-semibold text-violet-400">
                {item.title}
              </div>

              <div className="p-6 text-center text-lg">
                {item.linear}
              </div>

              <div className="p-6 text-center text-lg">
                {item.binary}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Premium Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">

          {/* Linear Search */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl"
          >
            <h2 className="text-4xl font-black text-violet-400">
              Linear Search
            </h2>

            <p className="mt-6 text-gray-300 leading-relaxed text-lg">
              Linear Search checks every element one-by-one
              until the target is found. It is simple but
              becomes slower for large datasets.
            </p>

            <div className="mt-10 bg-violet-600/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold">
                Best For
              </h3>

              <p className="mt-3 text-gray-300">
                Small or unsorted datasets
              </p>
            </div>
          </motion.div>

          {/* Binary Search */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl"
          >
            <h2 className="text-4xl font-black text-fuchsia-400">
              Binary Search
            </h2>

            <p className="mt-6 text-gray-300 leading-relaxed text-lg">
              Binary Search repeatedly divides the search
              space into half, making it extremely fast for
              large sorted datasets.
            </p>

            <div className="mt-10 bg-fuchsia-600/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold">
                Best For
              </h3>

              <p className="mt-3 text-gray-300">
                Large and sorted datasets
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}