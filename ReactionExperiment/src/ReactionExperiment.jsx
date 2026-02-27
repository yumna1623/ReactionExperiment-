import React, { useState, useEffect } from "react";

export default function ReactionExperiment() {
  const [stimulus, setStimulus] = useState("");
  const [expectedKey, setExpectedKey] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [trials, setTrials] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [sumRT, setSumRT] = useState(0);

  const maxTrials = 10;

  const generateStimulus = () => {
    const isLetter = Math.random() < 0.5;

    if (isLetter) {
      const letters = ["B", "K", "M", "T"];
      const randomLetter =
        letters[Math.floor(Math.random() * letters.length)];
      setStimulus(randomLetter);
      setExpectedKey("A");
    } else {
      const digits = ["2", "5", "7", "9"];
      const randomDigit =
        digits[Math.floor(Math.random() * digits.length)];
      setStimulus(randomDigit);
      setExpectedKey("L");
    }

    setStartTime(Date.now());
  };

  const handleKeyPress = (event) => {
    if (trials >= maxTrials || !stimulus) return;

    const pressedKey = event.key.toUpperCase();
    const reactionTime = Date.now() - startTime;

    setTrials((prev) => prev + 1);
    setSumRT((prev) => prev + reactionTime);

    if (pressedKey === expectedKey) {
      setCorrect((prev) => prev + 1);
    }

    generateStimulus();
  };

  const startExperiment = () => {
    setTrials(0);
    setCorrect(0);
    setSumRT(0);
    generateStimulus();
  };

  const avgRT = trials > 0 ? (sumRT / trials).toFixed(2) : 0;

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex flex-col items-center justify-center text-center px-4">

      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Letter vs Number Reaction Test
      </h1>

      {trials < maxTrials ? (
        <h2
          key={stimulus}
          className="text-8xl font-extrabold text-indigo-600 mb-8 animate-fall"
        >
          {stimulus}
        </h2>
      ) : (
        <h2 className="text-4xl font-bold text-green-600 mb-8">
          Experiment Finished
        </h2>
      )}

      <button
        onClick={startExperiment}
        className="bg-indigo-600 hover:bg-indigo-800 text-white px-6 py-2 rounded-lg shadow-md transition duration-300"
      >
        Start / Restart
      </button>

      <div className="mt-8 flex flex-wrap justify-center gap-4">

  <div className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg">
    <p className="text-sm opacity-80">Trials</p>
    <p className="text-xl font-bold">
      {trials} / {maxTrials}
    </p>
  </div>

  <div className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg">
    <p className="text-sm opacity-80">Correct</p>
    <p className="text-xl font-bold">
      {correct}
    </p>
  </div>

  <div className="bg-purple-600 text-white px-6 py-3 rounded-xl shadow-lg">
    <p className="text-sm opacity-80">Avg RT</p>
    <p className="text-xl font-bold">
      {avgRT} ms
    </p>
  </div>

</div>

      <p className="mt-4 font-medium text-gray-600">
        Press A for Letter | Press L for Number
      </p>
    </div>
  );
}