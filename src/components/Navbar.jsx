import { Link } from "react-router-dom";
import { Search } from "lucide-react";

import {
  NavLink,
} from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-4">
          
          <div className="bg-violet-600 p-3 rounded-2xl shadow-premium">
            <Search size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-wide">
              Algo Visualizer
            </h1>

            <p className="text-sm text-gray-400">
              Premium Search Simulation
            </p>
          </div>
        </div>

        {/* Menu */}
        <div className="hidden md:flex gap-10 text-gray-300 font-medium">

  <NavLink
    to="/"
    className={({ isActive }) =>
      isActive
        ? "text-violet-400"
        : "hover:text-violet-400 transition-all duration-300"
    }
  >
    Home
  </NavLink>

  <NavLink
    to="/linear"
    className={({ isActive }) =>
      isActive
        ? "text-violet-400"
        : "hover:text-violet-400 transition-all duration-300"
    }
  >
    Linear Search
  </NavLink>

  <NavLink
    to="/binary"
    className={({ isActive }) =>
      isActive
        ? "text-violet-400"
        : "hover:text-violet-400 transition-all duration-300"
    }
  >
    Binary Search
  </NavLink>

  <NavLink
    to="/compare"
    className={({ isActive }) =>
      isActive
        ? "text-violet-400"
        : "hover:text-violet-400 transition-all duration-300"
    }
  >
    Compare
  </NavLink>

  <NavLink
  to="/history"
  className={({ isActive }) =>
    isActive
      ? "text-violet-400"
      : "hover:text-violet-400 transition-all duration-300"
  }
>
  History
</NavLink>

</div>
      </div>
    </nav>
  );
}