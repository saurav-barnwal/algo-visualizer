import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function History() {

  const [history, setHistory] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [resultFilter, setResultFilter] =
    useState("All");

  useEffect(() => {

    fetchHistory();

  }, []);

  const fetchHistory = async () => {

    try {

      const res =
        await axios.get(
          "http://localhost:5000/api/history"
        );

      setHistory(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const deleteHistory = async (id) => {

    if (!window.confirm(
      "Delete this record?"
    )) return;

    try {

      await axios.delete(
        `http://localhost:5000/api/history/${id}`
      );

      fetchHistory();

    } catch (error) {

      console.log(error);

    }

  };

  const clearHistory = async () => {

    if (!window.confirm(
      "Clear all history?"
    )) return;

    try {

      await axios.delete(
        "http://localhost:5000/api/history"
      );

      fetchHistory();

    } catch (error) {

      console.log(error);

    }

  };

  const filteredHistory =
    history.filter((item) => {

      const matchesSearch =

        item.algorithm
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        item.result
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesResult =
        resultFilter === "All"
          ? true
          : item.result === resultFilter;

      return (
        matchesSearch &&
        matchesResult
      );

    });

  return (

    <div className="min-h-screen bg-[#020617] text-white">

      <Navbar />

      <div className="pt-40 px-5 max-w-7xl mx-auto">

        <h1
          className="
            text-6xl
            font-black
            text-center
            mb-12
          "
        >
          Search History
        </h1>

        {/* Search Box */}
        <div className="mb-6">

          <input
            type="text"
            placeholder="Search Algorithm..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            disabled={history.length === 0}
            className="
              w-full
              bg-slate-900
              border border-white/10
              rounded-2xl
              px-5 py-4
              text-white
              outline-none
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          />

        </div>

        <div className="mb-6">

          <select
            value={resultFilter}
            onChange={(e) =>
              setResultFilter(e.target.value)
            }
            disabled={history.length === 0}
            className="
      bg-slate-900
      border border-white/10
      rounded-xl
      px-5 py-3
      pr-6
      text-white
      disabled:opacity-50
      disabled:cursor-not-allowed
    "
          >

            <option value="All">
              All Results
            </option>

            <option value="Found">
              Found
            </option>

            <option value="Not Found">
              Not Found
            </option>

          </select>

        </div>

        {/* Clear All Button */}
        {history.length > 0 && (

          <div className="mb-6">

            <button
              onClick={clearHistory}
              className="
        bg-red-600
        hover:bg-red-500
        px-6 py-3
        rounded-xl
        font-bold
      "
            >
              Clear All History
            </button>

          </div>

        )}

        <div
          className="
            bg-slate-900
            rounded-3xl
            overflow-hidden
          "
        >

          <table className="w-full">

            <thead>

              <tr className="bg-violet-600">

                <th className="p-4">
                  Algorithm
                </th>

                <th className="p-4">
                  Target
                </th>

                <th className="p-4">
                  Result
                </th>

                <th className="p-4">
                  Steps
                </th>

                <th className="p-4">
                  Date
                </th>

                <th className="p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredHistory.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="
          p-10
          text-center
          text-slate-400
        "
                  >
                    No History Found
                  </td>

                </tr>

              ) : (

                filteredHistory.map((item) => (

                  <tr
                    key={item._id}
                    className="
          border-b
          border-slate-700
          text-center
        "
                  >

                    <td className="p-4">
                      {item.algorithm}
                    </td>

                    <td className="p-4">
                      {item.target}
                    </td>

                    <td className="p-4">
                      {item.result}
                    </td>

                    <td className="p-4">
                      {item.steps}
                    </td>

                    <td className="p-4">
                      {new Date(
                        item.createdAt
                      ).toLocaleString()}
                    </td>

                    <td className="p-4">

                      <button
                        onClick={() =>
                          deleteHistory(item._id)
                        }
                        className="
              bg-red-500
              hover:bg-red-400
              px-4 py-2
              rounded-lg
            "
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      <Footer />

    </div>

  );
}