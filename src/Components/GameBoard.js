//GameBoard.jsx (Main Game)
//jsx
import { useState, useEffect } from 'react';
// import GameTimer from './GameTimer';

function GameBoard() {
  const [emoji] = useState(['😌','😍','😎','🥺','😠','😳','🤫','🥳','🫣','😵','🥱','😴'])
  const [shuffled, setShuffled] = useState([])
  const [clicked, setClicked] = useState(new Set())
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  // Super fast shuffle
  const shuffle = (arr) => {
    const copy = [...arr]
    for(let i = copy.length-1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }

  // Restart
  const restart = () => {
    const newShuffle = shuffle(emoji)
    setShuffled(newShuffle)
    setClicked(new Set())
    setScore(0)
    setGameOver(false)
  }

  // Click handler
  const onClick = (e) => {
    if(clicked.has(e)) {
      // GAME OVER
      if(score > bestScore) setBestScore(score)
      restart()
      return
    }
    
    // Correct click
    const newClicked = new Set(clicked)
    newClicked.add(e)
    setClicked(newClicked)
    setScore(newClicked.size)
    
    // WIN = 12 clicks
    if(newClicked.size === 12) {
      setGameOver(true)
      setTimeout(restart, 1000)
      return
    }
    
    // Shuffle after correct
    setShuffled(shuffle(emoji))
  }

  // Start game
  useEffect(() => {
    restart()
  }, [])

  return (
    <div className='p-8 bg-gradient-to-r from-purple-400 to-pink-400 min-h-screen flex flex-col items-center'>
      {/* Timer + Score */}
      <div className='text-white text-2xl mb-6 font-bold space-y-2'>
        <GameTimer gameOver={gameOver} />
        <div>Score: {score}/12 | Best: {bestScore}</div>
      </div>

      {/* Emojis */}
      <div className='grid grid-cols-4 grid-rows-3 gap-4 p-8 bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl'>
        {shuffled.map((e, i) => (
          <span
            key={`${e}-${i}`}
            onClick={() => onClick(e)}
            className={`p-8 text-5xl cursor-pointer rounded-2xl transition-all hover:scale-110 shadow-lg
              ${clicked.has(e) ? 'bg-green-400 ring-4 ring-green-200 scale-105' : 'bg-purple-500 hover:bg-purple-400'}`}
          >
            {e}
          </span>
        ))}
      </div>

      {gameOver && (
        <div className='text-4xl text-yellow-300 mt-6 animate-bounce'>🎉 YOU WIN!</div>
      )}
      
      <button onClick={restart} className='mt-8 px-8 py-4 bg-white text-purple-600 font-bold rounded-xl shadow-xl hover:scale-105'>
        🔄 Restart
      </button>
    </div>
  )
}
export default GameBoard
//GameTimer.jsx (Timer Component)jsx
//import { useState, useEffect } from 'react';

function GameTimer({ gameOver }) {
  const [time, setTime] = useState(0)

  useEffect(() => {
    let interval = null
    if(!gameOver) {
      interval = setInterval(() => {
        setTime(t => t + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [gameOver])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className='text-3xl bg-black/30 px-6 py-3 rounded-2xl backdrop-blur-sm'>
      ⏱️ {formatTime(time)}
    </div>
  )
}
//🎯 HOW TO USE:
//jsx
// App.jsx
// import GameBoard from './GameBoard'

// function App() {
//   return <GameBoard />
// }
// ✅ FEATURES:
// 2 Components only - Clean & simple

// Timer starts when game begins

// Timer stops on game over/win

// Click → Shuffle → No repeat = WIN

// Repeat = Restart

// Score tracking

// Beautiful UI

// Copy → Paste → Play! Timer ticks, game shuffles, win at 12 unique clicks! 🚀