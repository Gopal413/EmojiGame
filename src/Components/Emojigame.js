import React, { useState } from "react";


function Emojigame() {
  const [emoji, setemoji] = useState([
    "😌",
    "😍",
    "😎",
    "🥺",
    "😠",
    "😳",
    "🤫",
    "🥳",
    "🫣",
    "😵",
    "🥱",
    "😴",
  ]);
  const [score, setscore] = useState(0);
  const [TotalScore, setTotalScore] = useState(0);
 // const [status, setstatus] = useState(0);
  const [selectedEmoji, setselectedemoji] = useState([null]);

  const Emojifun = (e) => {
    setemoji(ShuffleEmoji(emoji));
    setscore((pre) => pre + 1);
    const check = (selectedEmoji.includes(e))
    console.log("check",check)
 
    if (check === true) {
      gameover();
      return setselectedemoji([]);
    }

    if(selectedEmoji !== null){
      setselectedemoji([...selectedEmoji, e]);
    }

    if (score === 13) {
      alert("Your are the winner");
      restart();
    }

    console.log("e", e);
    console.log("selectemoji", selectedEmoji);
    console.log("emoji", emoji);
    console.log("score", score);
  };

  const gameover = () => {
    alert("Game over");
    
   if(score > TotalScore )
    {
        return (setTotalScore(score),restart());
    }    
    else{
        return restart();
    }
   
    //return "game return";
  };

  const restart = () => {
    setemoji(ShuffleEmoji(emoji));
    setscore(0);
    setselectedemoji([])
    console.log("selectemoji", selectedEmoji);
    console.log("emoji", emoji);
    console.log("score", score);
  };

  const ShuffleEmoji = (suffle) => {
    const copy = [...suffle];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  return (
    <div>
      <div className="min-h-screen flex justify-center items-center flex-col bg-purple-500">
        <div className="w-full h-[100px] mt-5 text-3xl gap-lg flex gap-8 justify-center">
          <span>Score :{score}</span>
          <span>Top Score :{TotalScore}</span>
        </div>
        <div className="w-[700px] h-[400px]  p-4 gap-5  grid grid-cols-4 grid-rows-3 text-5xl">
          {emoji.map((e) => (
            <span
              onClick={() => Emojifun(e)}
              className="p-4 bg-purple-700 cursor-pointer hover:bg-purple-400"
              key={e}
            >
              {e}
            </span>
          ))}
        </div>
      </div>
      
    </div>
  );
}

export default Emojigame;
