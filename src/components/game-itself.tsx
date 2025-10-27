import React, { useState, useRef, useEffect } from "react";
import { FaHandRock, FaHandPaper, FaHandScissors } from "react-icons/fa";
import { GiCrossedSwords, GiShield } from "react-icons/gi";

const GameItself: React.FC = () => {
  const choices = ["rock", "paper", "scissors", "sword", "shield"];
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const clickSound = useRef<HTMLAudioElement | null>(null);
  const winSound = useRef<HTMLAudioElement | null>(null);
  const loseSound = useRef<HTMLAudioElement | null>(null);
  const drawSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {

    winSound.current = new Audio("/sounds/win.mp3");
    loseSound.current = new Audio("/sounds/Lose.mp3");
    drawSound.current = new Audio("/sounds/draw.mp3");

    [clickSound, winSound, loseSound, drawSound].forEach((r) => r.current?.load());
  }, []);

  const playAudio = (audioRef: React.RefObject<HTMLAudioElement>) => {
    audioRef.current?.play().catch((err) => console.warn("Audio play failed:", err));
  };

  const playGame = (choice: string) => {
    setUserChoice(choice);


    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    setComputerChoice(randomChoice);

    let roundResult = "";
    const winMap: { [key: string]: string[] } = {
      rock: ["scissors", "sword"],
      paper: ["rock"],
      scissors: ["paper"],
      sword: ["paper", "scissors"],
      shield: ["paper", "sword", "scissors"],
    };

    if (choice === randomChoice) {
      roundResult = "It's a draw!";
      playAudio(drawSound);
    } else if (winMap[choice].includes(randomChoice)) {
      roundResult = "You win!";
      setScore((s) => s + 1);
      playAudio(winSound);
    } else {
      roundResult = "You lose!";
      setScore((s) => s - 1);
      playAudio(loseSound);
    }

    setResult(roundResult);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-700 text-white p-6">
      <h1 className="text-4xl font-bold mb-6 tracking-wide">Rock Paper Scissors Sword Shield</h1>

      <div className="flex space-x-6 mb-10 flex-wrap justify-center">
        <button
          onClick={() => playGame("rock")}
          className="p-6 rounded-full bg-slate-800 hover:bg-slate-600 shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <FaHandRock className="text-5xl" />
        </button>
        <button
          onClick={() => playGame("paper")}
          className="p-6 rounded-full bg-slate-800 hover:bg-slate-600 shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <FaHandPaper className="text-5xl" />
        </button>
        <button
          onClick={() => playGame("scissors")}
          className="p-6 rounded-full bg-slate-800 hover:bg-slate-600 shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <FaHandScissors className="text-5xl" />
        </button>
        <button
          onClick={() => playGame("sword")}
          className="p-6 rounded-full bg-slate-800 hover:bg-slate-600 shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <GiCrossedSwords className="text-5xl" />
        </button>
        <button
          onClick={() => playGame("shield")}
          className="p-6 rounded-full bg-slate-800 hover:bg-slate-600 shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <GiShield className="text-5xl" />
        </button>
      </div>

      <div className="text-xl mb-4 text-center">
        <p>
          You chose: <span className="font-semibold text-green-400">{userChoice}</span>
        </p>
        <p>
          Computer chose: <span className="font-semibold text-red-400">{computerChoice}</span>
        </p>
      </div>

      <h2
        className={`text-3xl mb-6 transition-all duration-300 ${
          result === "You win!"
            ? "text-green-400"
            : result === "You lose!"
            ? "text-red-400"
            : "text-yellow-400"
        }`}
      >
        {result}
      </h2>

      <div className="bg-slate-800 px-6 py-3 rounded-lg shadow-xl text-2xl">
        Score: <span className="font-bold text-emerald-400">{score}</span>
      </div>
    </div>
  );
};

export default GameItself;
