import { useState } from "react";
import { useNavigate } from "react-router-dom";

const questions = [
  { q: "2+2?", a: ["3", "4", "5"], correct: 1 },
  { q: "Capital of Pakistan?", a: ["Karachi", "Islamabad"], correct: 1 },
];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (i) => {
    if (!answered) {
      if (i === questions[index].correct) {
        setScore(score + 1);
      }
      setAnswered(true);
    }
  };

  const next = () => {
    setAnswered(false);
    if (index === questions.length - 1) {
      navigate("/result", { state: { score } });
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div>
      <h2>{questions[index].q}</h2>

      {questions[index].a.map((opt, i) => (
        <button key={i} onClick={() => handleAnswer(i)}>
          {opt}
        </button>
      ))}

      <br />
      <button onClick={() => setIndex(index - 1)} disabled={index === 0}>
        Prev
      </button>

      <button onClick={next}>Next</button>
    </div>
  );
}