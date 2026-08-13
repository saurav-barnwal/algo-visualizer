import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import axios from "axios";

import {
  binarySearch,
} from "../algorithms/binarySearch";

export default function BinarySearch() {

  const [inputArray, setInputArray] =
    useState("");

  const [target, setTarget] =
    useState("");

  const [array, setArray] =
    useState([]);

  const [mid, setMid] =
    useState(-1);

  const [found, setFound] =
    useState(-1);

  const [steps, setSteps] =
    useState(0);

  const [left, setLeft] =
    useState(-1);

  const [right, setRight] =
    useState(-1);

  const [message, setMessage] =
    useState("");

  // CURRENT COMPARISON VALUE
  const [currentValue, setCurrentValue] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  // SPEED CONTROL
  const [speed, setSpeed] =
    useState(500);

  // PAUSE STATE
  const [paused, setPaused] =
    useState(false);

  // IMPORTANT FOR PAUSE/RESUME
  const pausedRef = useRef(false);

  // RANDOM ARRAY GENERATOR
  const generateRandomArray = () => {

    const randomArr = Array.from(
      { length: 8 },
      () => Math.floor(Math.random() * 100)
    );

    // SORT REQUIRED
    randomArr.sort((a, b) => a - b);

    setInputArray(randomArr.join(","));

    const randomTarget =
      randomArr[
      Math.floor(
        Math.random() * randomArr.length
      )
      ];

    setTarget(randomTarget.toString());
  };

  // START SEARCH
  const startSearch = async () => {

    // RESET PAUSE
    pausedRef.current = false;
    setPaused(false);

    // RESET CURRENT VALUE
    setCurrentValue(null);

    // EMPTY VALIDATION
    if (
      !inputArray.trim() ||
      !target.trim()
    ) {
      setMessage(
        "Please enter array and target value"
      );
      return;
    }

    // NUMBER VALIDATION
    const tempArr =
      inputArray.split(",");

    const validNumbers =
      tempArr.every((item) =>
        !isNaN(item.trim())
      );

    if (
      !validNumbers ||
      isNaN(target)
    ) {
      setMessage(
        "Please enter valid numbers"
      );
      return;
    }

    const arr = inputArray
      .split(",")
      .map(Number)
      .sort((a, b) => a - b);

    setArray(arr);

    setMid(-1);
    setFound(-1);
    setSteps(0);

    setMessage("Searching...");
    setLoading(true);

    const result =
      await binarySearch(
        arr,
        target,
        setMid,
        setFound,
        setSteps,
        setCurrentValue,
        setLeft,
        setRight,
        speed,
        pausedRef
      );

    let resultText = "";

    if (result.found) {

      resultText = "Found";
      setMessage("Element Found");

    } else {

      resultText = "Not Found";
      setMessage("Element Not Found");

    }

    // SAVE TO MONGODB
    try {

      await axios.post(
        "http://localhost:5000/api/history",
        {
          algorithm: "Binary Search",
          array: arr,
          target: Number(target),
          result: resultText,
          steps: result.steps
        }
      );

      console.log("History Saved");

    } catch (error) {

      console.log(
        "History Save Failed",
        error
      );

    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      <Navbar />

      <div className="pt-40 px-5 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-black text-center"
        >
          Binary Search Visualizer
        </motion.h1>

        {/* Main Card */}
        <div className="mt-16 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10">

          {/* Random Button */}
          <div className="flex justify-end mb-6">

            <button
              onClick={generateRandomArray}
              className="
                px-6 py-3
                rounded-xl
                bg-blue-600
                hover:bg-blue-500
                transition-all duration-300
                text-white font-semibold
              "
            >
              Generate Random Array
            </button>

          </div>

          {/* Inputs */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* Sorted Array Input */}
            <div>

              <h3 className="mb-3 text-lg font-semibold text-violet-300">
                Sorted Array Input
              </h3>

              <input
                type="text"
                value={inputArray}
                onChange={(e) =>
                  setInputArray(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    startSearch();
                  }
                }}
                placeholder="Enter sorted array"
                className="
                  w-full
                  bg-slate-900
                  border border-white/10
                  rounded-2xl
                  px-6 py-5
                  outline-none
                  text-lg
                "
              />

            </div>

            {/* Target Input */}
            <div>

              <h3 className="mb-3 text-lg font-semibold text-violet-300">
                Target Value
              </h3>

              <input
                type="text"
                value={target}
                onChange={(e) =>
                  setTarget(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    startSearch();
                  }
                }}
                placeholder="Target value"
                className="
                  w-full
                  bg-slate-900
                  border border-white/10
                  rounded-2xl
                  px-6 py-5
                  outline-none
                  text-lg
                "
              />

            </div>

          </div>

          {/* Speed Control */}
          <div className="mt-8">

            <div className="flex justify-between mb-3">

              <h3 className="text-lg font-semibold text-violet-300">
                Animation Speed
              </h3>

              <span className="text-sm text-slate-400">
                {2100 - speed} ms
              </span>

            </div>

            <input
              type="range"
              min="100"
              max="2000"
              step="100"
              value={speed}
              onChange={(e) =>
                setSpeed(Number(e.target.value))
              }
              className="w-full"
            />

          </div>

          {/* Pause Button */}
          <button
            onClick={() => {

              setPaused((prev) => {

                pausedRef.current = !prev;

                return !prev;
              });

            }}
            className="
              mt-6 w-full
              bg-yellow-500
              hover:bg-yellow-400
              transition-all duration-300
              py-4 rounded-2xl
              text-lg font-bold
              text-black
            "
          >
            {paused ? "Resume" : "Pause"}
          </button>

          {/* Start Button */}
          <button
            onClick={startSearch}
            disabled={loading}
            className="
              mt-6 w-full
              bg-violet-600
              hover:bg-violet-500
              transition-all duration-300
              py-5 rounded-2xl
              text-xl font-bold
              shadow-premium
              disabled:opacity-50
            "
          >
            {loading
              ? "Searching..."
              : "Start Visualization"}
          </button>

          {/* Array Visualization */}
          <div className="flex flex-wrap justify-center gap-6 mt-16">

            {array.map((item, index) => {

              let style =
                "bg-violet-600 shadow-premium";

              if (index === found) {
                style =
                  "bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.8)]";
              }

              else if (index === mid) {
                style =
                  "bg-yellow-400 text-black shadow-[0_0_30px_rgba(250,204,21,0.8)]";
              }

              else if (
                index < left ||
                index > right
              ) {
                style =
                  "bg-slate-800 opacity-40";
              }

              return (
                <div
                  key={index}
                  className={`
                    w-20 h-20 rounded-2xl
                    flex flex-col items-center justify-center
                    text-2xl font-black
                    transition-all duration-500
                    ${style}
                  `}
                >
                  {item}
                </div>
              );
            })}

          </div>

          {/* CURRENT COMPARISON */}
          <div className="mt-16">

            <div className="
              bg-slate-900
              border border-white/10
              rounded-3xl
              p-8
            ">

              <h2 className="
                text-2xl font-bold
                text-violet-400
                mb-8
              ">
                Current Comparison
              </h2>

              <div className="
                flex items-center
                justify-center
                gap-10
                flex-wrap
              ">

                {/* CURRENT ELEMENT */}
                <div className="text-center">

                  <div className="
                    w-24 h-24
                    rounded-2xl
                    bg-yellow-400
                    text-black
                    flex items-center justify-center
                    text-4xl font-black
                    shadow-[0_0_30px_rgba(250,204,21,0.7)]
                  ">
                    {currentValue ?? "-"}
                  </div>

                  <p className="
                    mt-4
                    text-yellow-400
                    font-bold
                  ">
                    Mid Element
                  </p>

                </div>

                {/* SYMBOL */}
                <div className="
                  text-6xl font-black
                  text-red-400
                ">
                  {currentValue === null
                    ? "?"
                    : currentValue === Number(target)
                      ? "="
                      : "≠"}
                </div>

                {/* TARGET */}
                <div className="text-center">

                  <div className="
                    w-24 h-24
                    rounded-2xl
                    bg-green-500
                    flex items-center justify-center
                    text-4xl font-black
                    shadow-[0_0_30px_rgba(34,197,94,0.7)]
                  ">
                    {target || "-"}
                  </div>

                  <p className="
                    mt-4
                    text-green-400
                    font-bold
                  ">
                    Target Value
                  </p>

                </div>

              </div>

              {/* EXPLANATION */}
              <div className="
                mt-10
                bg-slate-800
                rounded-2xl
                p-5
                text-center
                text-xl font-semibold
              ">

                {currentValue === null
                  ? "Waiting to start comparison..."
                  : currentValue === Number(target)
                    ? `${currentValue} = ${target} → Element Found`
                    : message === "Element Not Found"
                      ? `${currentValue} ≠ ${target} → Target Not Found`
                      : `${currentValue} ≠ ${target} → Continue Searching`
                }

              </div>

            </div>

          </div>

          {/* Pointer Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">

            <div className="bg-slate-900 border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-violet-400">
                Left Pointer
              </h2>

              <p className="mt-5 text-5xl font-black">
                {left}
              </p>

            </div>

            <div className="bg-slate-900 border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-yellow-400">
                Mid Pointer
              </h2>

              <p className="mt-5 text-5xl font-black">
                {mid}
              </p>

            </div>

            <div className="bg-slate-900 border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-fuchsia-400">
                Right Pointer
              </h2>

              <p className="mt-5 text-5xl font-black">
                {right}
              </p>

            </div>

          </div>

          {/* Result Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="bg-slate-900 border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-violet-400">
                Search Result
              </h2>

              <p className="mt-5 text-3xl font-black">
                {message || "Waiting to start visualization"}
              </p>

            </div>

            <div className="bg-slate-900 border border-white/10 rounded-3xl p-8">

              <h2 className="text-2xl font-bold text-violet-400">
                Steps Taken
              </h2>

              <p className="mt-5 text-5xl font-black">
                {steps}
              </p>

            </div>

          </div>

        </div>
      </div>

      <Footer />

    </div>
  );
}