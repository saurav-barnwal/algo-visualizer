export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-black/20 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row justify-between items-center">

        <div>
          <h2 className="text-2xl font-black text-violet-400">
            Algo Visualizer
          </h2>

          <p className="text-gray-400 mt-2">
            Premium Searching Algorithm Simulation
          </p>
        </div>

        <div className="mt-6 md:mt-0 text-gray-500">
          Developed by Saurav Barnwal
        </div>
      </div>
    </footer>
  );
}