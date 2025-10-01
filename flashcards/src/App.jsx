// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



import { useState } from 'react';
import './App.css';

const App = () => {
  // Array of card pairs (question and answer dictionaries)
  const cardPairs = [
    {
      question: "Who is Cloe based on?",
      answer: "Cloe is based on the actress Briteny Spears."
    },
    {
      question: "What year were the Bratz dolls first released?",
      answer: "Bratz dolls were first released in 2001."
    },
    {
      question: "Who created the Bratz doll line?",
      answer: "Carter Bryant created the Bratz doll line while working at Mattel."
    },
    {
      question: "What does 'Bratz' stand for?",
      answer: "Bratz stands for 'Bratty' - representing confident, independent girls with attitude."
    },
    {
      question: "Name the four original Bratz girls.",
      answer: "The four original Bratz girls are Yasmin, Cloe, Jade, and Sasha."
    }
  ];

  const [isFlipped, setIsFlipped] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  const getRandomCardIndex = () => {
    return Math.floor(Math.random() * cardPairs.length);
  };

  const handleNextCard = () => {
    setIsFlipped(false); // Reset flip state
    setCurrentCardIndex(getRandomCardIndex());
  };

  const currentCard = cardPairs[currentCardIndex];

  return (
    <div className="App">
      <h1>Bratz Girls Quiz!</h1>
      <p>Test your knowledge about the Bratz Girls! Flip card to reveal answer.</p>
      <p>Number of flashcards: {cardPairs.length}</p>



      <div className="flip-card" onClick={handleCardClick}>
        <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}>
          <div className="flip-card-front">
            <p>{currentCard.question}</p>
          </div>

          <div className="flip-card-back">
            <p>{currentCard.answer}</p>
          </div>
        </div>
      </div>

      <div className="card-navigation">
        <button onClick={handleNextCard}>
          Next
        </button>
      </div>


    </div>
  )

}

export default App

