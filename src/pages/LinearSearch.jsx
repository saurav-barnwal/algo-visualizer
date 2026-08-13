import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import ArrayBox from "../components/ArrayBox";
import { linearSearch } from "../algorithms/linearSearch";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import axios from "axios";

export default function LinearSearch() {

  const [inputArray, setInputArray] =
    useState("");

  const [target, setTarget] =
    useState("");

  const [array, setArray] =
    useState([]);

  const [current, setCurrent] =
    useState(-1);

  const [found, setFound] =
    useState(-1);

  const [steps, setSteps] =
    useState(0);

  const [message, setMessage] =
    useState("");

  const [currentValue, setCurrentValue] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [speed, setSpeed] =
    useState(500);

  const [paused, setPaused] =
    useState(false);

  // PAUSE/RESUME REF
  const pausedRef = useRef(false);

  // RANDOM ARRAY GENERATOR
  const generateRandomArray = () => {

    const randomArr = Array.from(
      { length: 8 },
      () => Math.floor(Math.random() * 100)
    );

    setInputArray(randomArr.join(","));

    const randomTarget =
      randomArr[
      Math.floor(Math.random() * randomArr.length)
      ];

    setTarget(randomTarget.toString());
  };

  // START SEARCH
  const startSearch = async () => {

    // RESET PAUSE
    pausedRef.current = false;
    setPaused(false);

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

    // VALID NUMBER CHECK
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
      .map(Number);

    setArray(arr);

    setCurrent(-1);
    setFound(-1);
    setSteps(0);
    setCurrentValue(null);

    setMessage("Searching...");
    setLoading(true);

    const searchResult = await linearSearch(
      arr,
      target,
      setCurrent,
      setFound,
      setSteps,
      setCurrentValue,
      speed,
      pausedRef
    );

    let resultText = "";

    if (searchResult.found) {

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
          algorithm: "Linear Search",
          array: arr,
          target: Number(target),
          result: resultText,
          steps: searchResult.steps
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
          Linear Search Visualizer
        </motion.h1>

        {/* Main Card */}
        <div className="
          mt-16
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-3xl
          p-10
        ">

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

            {/* Array Input */}
            <div>

              <h3 className="
                mb-3
                text-lg
                font-semibold
                text-violet-300
              ">
                Array Input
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
                placeholder="Enter array"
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

              <h3 className="
                mb-3
                text-lg
                font-semibold
                text-violet-300
              ">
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

          {/* Speed Slider */}
          <div className="mt-8">

            <div className="flex justify-between mb-3">

              <h3 className="
                text-lg
                font-semibold
                text-violet-300
              ">
                Animation Speed
              </h3>

              <span className="
                text-sm
                text-slate-400
              ">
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

          {/* Pause Resume Button */}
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
          <div className="
            flex flex-wrap
            justify-center
            gap-6
            mt-16
          ">

            {array.map((item, index) => (

              <ArrayBox
                key={index}
                value={item}
                active={index === current}
                found={index === found}
              />

            ))}

          </div>

          {/* Current Comparison Box */}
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

                {/* Current Element */}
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
                    Current Element
                  </p>

                </div>

                {/* Symbol */}
                <div className="
                  text-6xl
                  font-black
                  text-red-400
                ">
                  {currentValue === Number(target)
                    ? "="
                    : "≠"}
                </div>

                {/* Target Value */}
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

              {/* Text Explanation */}
              <div className="
                mt-10
                bg-slate-800
                rounded-2xl
                p-5
                text-center
                text-xl
                font-semibold
              ">
                {currentValue === null
                  ? "Waiting to start comparison..."
                  : currentValue === Number(target)
                    ? `${currentValue} = ${target} → Element Found`
                    : message === "Element Not Found"
                      ? `${currentValue} ≠ ${target} → Target Not Found`
                      : `${currentValue} ≠ ${target} → Moving to next element`
                }

              </div>

            </div>

          </div>

          {/* Result Cards */}
          <div className="
            grid md:grid-cols-2
            gap-6
            mt-16
          ">

            {/* Result */}
            <div className="
              bg-slate-900
              border border-white/10
              rounded-3xl
              p-8
            ">

              <h2 className="
                text-2xl
                font-bold
                text-violet-400
              ">
                Search Result
              </h2>

              <p className="
                mt-5
                text-3xl
                font-black
              ">
                {message ||
                  "Waiting to start visualization"}
              </p>

            </div>

            {/* Steps */}
            <div className="
              bg-slate-900
              border border-white/10
              rounded-3xl
              p-8
            ">

              <h2 className="
                text-2xl
                font-bold
                text-violet-400
              ">
                Steps Taken
              </h2>

              <p className="
                mt-5
                text-5xl
                font-black
              ">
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