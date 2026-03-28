import { useLocation } from "react-router-dom";

export default function Result() {
  const location = useLocation();

  const score = location.state?.score ?? 0;

  return (
    <div>
      <h1>Your Score: {score}</h1>
    </div>
  );
}