import { useState } from 'react'

import './App.css'
import PlayGround from './components/PlayGround';

function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [highestScore, setHighestScore] = useState(0);
  const [cardsNumber, setCardsNumber] = useState('10');
  const [clickedCards, setClickedCards] = useState(new Set());

  return (
    <>
      <header>
        <h1>Memory Game</h1>
        <div className='scores'>
          <span>Score: {currentScore}</span>
          <span>Highest Score: {highestScore}</span>
        </div>
        <p>Get points by clicking on an image but don't click on any more than once!</p>
        <div className='number-input'>
          <label for="card-num">Choose number of cards: </label>
          <input 
            id='card-num' 
            type='number' 
            min={3} 
            max={20} 
            value={cardsNumber} 
            onChange={(e) => {
              setCardsNumber(e.target.value);
              setCurrentScore(0);
              setHighestScore(0);
              setClickedCards(new Set());
            }}
            >
          </input>
        </div>
      </header>
      <section>
        <PlayGround 
          currentScore={currentScore} 
          highestScore={highestScore} 
          setCurrentScore={setCurrentScore} 
          setHighestScore={setHighestScore}
          cardsNumber={cardsNumber}
          clickedCards={clickedCards}
          setClickedCards={setClickedCards}/>
      </section>
    </>
  )
}

export default App;
