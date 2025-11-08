import React, { useEffect, useState } from 'react'

const App = () => {
  const [curScore, setCurScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [len, setLen] = useState(1);
  const arrowUpHandler = () => {
    
  }
  const arrowDownHandler = () => {

  }
  const arrowLeftHandler = () => {

  }
  const arrowRightHandler = () => {

  }
  useEffect(()=>{
    const handleKeyPress = (e) => {
      // console.log(e);
      switch(e.key){
        case 'ArrowUp': 
          arrowUpHandler();
          break;
        case 'ArrowDown': 
          arrowDownHandler();
          break;
        case 'ArrowLeft': 
          arrowLeftHandler();
          break;
        case 'ArrowRight': 
          arrowRightHandler();
          break;
        default:
          alert("press up down left right to play!!");
          break;
      }
    }
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  },[]);

  return (
    <div className="h-screen">
      {/* Score and high score */ }
      <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex text-3xl gap-24 items-between justify-evenly">
        <div className="">Score : {curScore}</div>
        <div className="">High Score : {highScore}</div>
      </div>
      {/* Scope Where the snake will run */}
      <div className="grid grid-cols-12 grid-rows-12 border-4 border-yellow-300 w-[600px] h-[600px]">
        {/* snake */}
        <div className="bg-orange-400 w-12 h-12 rounded-xl flex items-center justify-center">1</div>
        <div className="flex items-center justify-center">
        {/* egg */}
          <div className="bg-purple-400 w-6 h-6 rounded-full flex justify-center items-center"></div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default App
