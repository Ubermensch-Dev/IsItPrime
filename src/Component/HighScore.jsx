import React, { use, useEffect, useState } from "react";

function HighScore({ scoreN }) {
  const [score, setscore] = useState(localStorage.getItem("highscore") || 0);
  useEffect(() => {
    setscore(localStorage.getItem("highscore") || 0);
  }, [scoreN]);
  return (
    <p className="font-extrabold text-white text-3xl absolute right-10 top-5">
      {`High score: ${score}`}
    </p>
  );
}

export default HighScore;
