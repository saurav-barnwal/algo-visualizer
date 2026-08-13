import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import LinearSearch from "./pages/LinearSearch";
import BinarySearch from "./pages/BinarySearch";
import Compare from "./pages/Compare";
import History from "./pages/History";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/linear"
          element={<LinearSearch />}
        />

        <Route
          path="/binary"
          element={<BinarySearch />}
        />

        <Route
          path="/compare"
          element={<Compare />}
        />

        <Route
          path="/history"
          element={<History />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;