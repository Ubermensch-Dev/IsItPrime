import React, { useEffect, useRef } from "react";
import HighScore from "./HighScore";
import { useNavigate } from "react-router-dom";
import FurElise from "../music/FurElise.mp3";
import { howl } from "howler";
function Hero() {
  const navigate = useNavigate();
  const bgMusic = useRef(null);
  useEffect(() => {
    bgMusic.current = new Howl({
      src: [FurElise],
      loop: true,
      volume: 0.4,
    });
  });

  const startMusic = () => {
    bgMusic.current.play();

    // Remove listeners after first interaction
    window.removeEventListener("click", startMusic);
    window.removeEventListener("keydown", startMusic);
    window.removeEventListener("touchstart", startMusic);
  };

  // First user interaction triggers music
  window.addEventListener("click", startMusic);
  window.addEventListener("keydown", startMusic);
  window.addEventListener("touchstart", startMusic);

  return (
    <div className="bg-[#bfedef]  w-[100vw] h-[100vh] flex flex-col items-center gap-[30vh]">
      <HighScore />
      <h1 className="oi-regular text-[#FE5F55] text-7xl text-center rotate-[5deg] pt-20">
        Is It Prime
      </h1>
      <button
        onClick={() => {
          // audio.play();
          navigate("/game");
        }}
        className="bg-[#FE5F55] text-2xl text-[#bfedef] rounded-full w-[20vw] h-[8vh]"
      >
        Let's play
      </button>
    </div>
  );
}

export default Hero;
