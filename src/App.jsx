import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [errors, setErrors] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [loading, setLoading] = useState(false);

const fallbackSentences = [
  "Motivation can take two primary forms, intrinsic and extrinsic. Intrinsic motivation is the inner fire that is fueled by personal satisfaction, passion, and a deep sense of purpose. It emanates from within and is sustained by the joy of the pursuit itself. Extrinsic motivation, on the other hand, is influenced by external rewards like money, fame, or praise. While both forms of motivation have their place, intrinsic motivation tends to be more sustainable and fulfilling in the long run.",
  "Understanding the Motivation Cycle is crucial to effective motivation management. This cycle consists of three phases: initiation, persistence, and completion. Recognizing these phases can provide valuable insights into maintaining motivation.",
  "In the initiation phase, motivation is often at its peak. This is when the excitement and anticipation of a new goal or project are at their highest. However, this initial surge of motivation is often short-lived, making it essential to transition into the persistence phase.",
  "The persistence phase is where the real work happens. Motivation can fluctuate during this phase, but this is when consistent effort and determination are required to achieve your goals. Many individuals experience a dip in motivation during this stage, which can be discouraging.",
  "Finally, the completion phase is the culmination of your efforts. When you successfully reach your goal, motivation often surges once again. It's a rewarding and satisfying phase, but it's important to have a plan for what comes next to prevent a motivation drop-off.",
];

const fetchSentence = async () => {
  // show fallback instantly (no waiting)
  const randomFallback =
    fallbackSentences[Math.floor(Math.random() * fallbackSentences.length)];

  setText(randomFallback);

  try {
    const res = await fetch("https://api.quotable.io/random");

    if (!res.ok) throw new Error("API Error");

    const data = await res.json();

    // replace fallback with API sentence
    setText(data.content);
  } catch (error) {
     // fallback sentence if API fails
    const randomFallback =
      fallbackSentences[Math.floor(Math.random() * fallbackSentences.length)];

    setText(randomFallback);
  }
};


  useEffect(() => {
    fetchSentence();
  }, []);

  // Timer logic
  useEffect(() => {
    let timer;

    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const handleChange = (e) => {
    const value = e.target.value;

    if (!isRunning) {
      setIsRunning(true);
    }

    setInput(value);

    let correct = 0;
    let wrong = 0;

    for (let i = 0; i < value.length; i++) {
      if (value[i] === text[i]) {
        correct++;
      } else {
        wrong++;
      }
    }

    setCorrectChars(correct);
    setErrors(wrong);
  };

 const resetTest = () => {
  setInput("");
  setTimeLeft(60);
  setIsRunning(false);
  setErrors(0);
  setCorrectChars(0);

  setTimeout(() => {
    fetchSentence();
  }, 500);
};


  const totalTyped = input.length;
  const minutes = (60 - timeLeft) / 60;

  const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
  const cpm = minutes > 0 ? Math.round(correctChars / minutes) : 0;
  const accuracy =
    totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 0;

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">⌨️ Typing Speed Test</h1>

        <div className="stats">
          <div className="stat-box">
            <p className="stat-label">Time Left</p>
            <h2>{timeLeft}s</h2>
          </div>

          <div className="stat-box">
            <p className="stat-label">WPM</p>
            <h2>{wpm}</h2>
          </div>

          <div className="stat-box">
            <p className="stat-label">CPM</p>
            <h2>{cpm}</h2>
          </div>

          <div className="stat-box">
            <p className="stat-label">Accuracy</p>
            <h2>{accuracy}%</h2>
          </div>

          <div className="stat-box">
            <p className="stat-label">Errors</p>
            <h2>{errors}</h2>
          </div>
        </div>

        <div className="text-area">
          {loading ? (
            <p style={{ textAlign: "center" }}>Loading sentence...</p>
          ) : (
            text.split("").map((char, index) => {
              let className = "";

              if (index < input.length) {
                className = input[index] === char ? "correct" : "wrong";
              }

              return (
                <span key={index} className={className}>
                  {char}
                </span>
              );
            })
          )}
        </div>

        <textarea
          className="input-box"
          placeholder="Start typing here..."
          value={input}
          onChange={handleChange}
          disabled={timeLeft === 0 || loading}
        ></textarea>

        <button className="reset-btn" onClick={resetTest} disabled={loading}>
          New Sentence 🔄
        </button>

        {timeLeft === 0 && (
          <div className="result">
            <h2>🎉 Test Completed!</h2>
            <p>
              Your Typing Speed: <b>{wpm} WPM</b>
            </p>
            <p>
              Accuracy: <b>{accuracy}%</b>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
