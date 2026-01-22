import React, { Children, useEffect, useState } from "react";
import isPrime from "../functions/IsPrime";
import NumberFunc from "../functions/Number";
import HighScore from "./HighScore";
import audio from "../music/click.mp3";
function GameOver({ state, setstate, score, setscore, click }) {
  useEffect(() => {
    if (state === true) {
      SaveHighScore(score, setscore);
    }
  }, [state]);
  if (!state) return null;
  return (
    <div className="w-[100vw] absolute h-[100vh] bg-teal-200 z-10 flex items-center gap-10 flex-col">
      <h2 className="pt-20 text-3xl text-center text-white oi-regular">
        Game Over
      </h2>
      <button
        onClick={() => {
          click.play();
          setstate(false);
        }}
        className="w-[10vw] h-8 rounded-full text-white bg-green-500"
      >
        Restart
      </button>
    </div>
  );
}
const NewNumber = (setNumberVal) => {
  setNumberVal(NumberFunc());
};

const SaveHighScore = (score, setscore) => {
  let highscore = localStorage.getItem("highscore") || 0;
  highscore = Number(highscore);
  if (score > highscore) {
    localStorage.setItem("highscore", score);
  }
  setscore(0);
};

function Game() {
  const [score, setscore] = useState(0);
  const [State, setState] = useState(false);
  const click = new Audio(audio);
  const [NumberVal, setNumberVal] = useState(NumberFunc());
  return (
    <div className="bg-[rgb(191,237,239)] w-[100vw] h-[100vh]  ">
      <HighScore scoreN={score}></HighScore>

      {State && (
        <GameOver
          click={click}
          state={State}
          setstate={setState}
          score={score}
          setscore={setscore}
        />
      )}
      <p className="absolute text-3xl font-extrabold text-white right-10 top-12">
        {` score: ${score}`}
      </p>
      <h1 className="oi-regular text-[#FE5F55] text-4xl text-center pt-[20vh]">
        {NumberVal}
      </h1>
      <div className="flex justify-around w-full pt-20">
        <button
          className="w-[10vw] h-8 rounded-full text-white bg-green-500"
          onClick={() => {
            click.play();
            if (isPrime(NumberVal)) {
              console.log("Correct Answer");
              setscore(score + 1);
              NewNumber(setNumberVal);
            } else {
              console.log("Wrong Answer");
              setState(true);
            }
          }}
        >
          Is a Prime
        </button>
        <button
          className="w-[10vw] h-8 rounded-full text-white bg-red-600"
          onClick={() => {
            click.play();
            if (isPrime(NumberVal)) {
              console.log("wrong Answer");
              setState(true);
            } else {
              console.log("correct Answer");
              setscore(score + 1);
              NewNumber(setNumberVal);
            }
          }}
        >
          Is not a Prime
        </button>
      </div>
    </div>
  );
}

export default Game;
