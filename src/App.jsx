import { useState } from "react";
import './App.css';

const App = () => {
  // Array of card pairs
  const cardPairs = [
    {
      question: "Who is Cloe based on?",
      answer: "Briteny Spears"
    },
    {
      question: "What year were the Bratz dolls first released?",
      answer: "2001"
    },
    {
      question: "Who created the Bratz doll line?",
      answer: "Carter Bryant"
    },
    {
      question: "What does 'Bratz' stand for?",
      answer: "'Bratty' - representing confident, independent girls with attitude"
    },
    {
      question: "Name the four original Bratz girls.",
      answer: "Yasmin, Cloe, Jade, and Sasha"
    }
  ];

  const [isFlipped, setIsFlipped] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [userGuess, setUserGuess] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  // const getRandomCardIndex = () => {
  //   return Math.floor(Math.random() * cardPairs.length);
  // };

  const handleNextCard = () => {
    setIsFlipped(false); // Reset flip state
    setCurrentCardIndex(currentCardIndex + 1);
    setUserGuess("");
    setFeedback("");
  };

  const handleBackCard = () => {
    setIsFlipped(false); // Reset flip state
    setCurrentCardIndex(currentCardIndex - 1);
    setUserGuess("");
    setFeedback("");
  };

  const currentCard = cardPairs[currentCardIndex];

  const handleGuess = (event) => {
    setUserGuess(event.target.value);
  }

  const handleFeedback = (event) => {
    event.preventDefault(); // prevent pg refresh 
    // compare guess to answer
    if (userGuess.toLowerCase() === currentCard.answer.toLowerCase()) {
      setFeedback("Correct!");
    } else {
      setFeedback("Incorrect. Try again!");
    }
  }

  return (
    <div className="App">
      <h1>Bratz Girls Quiz!</h1>
      <p>Test your knowledge about the Bratz Girls! 
        Submit your guess and flip card to reveal answer.</p>
      <p>Card {currentCardIndex + 1} of {cardPairs.length}</p>

      
      <form onSubmit={handleFeedback}>
        <label htmlFor="userAnswer">Your Answer:</label>
        <div className="input-group">
          <input type="text" id="userAnswer" value={userGuess} onChange={handleGuess} />
          <button type="submit">Submit</button>
        </div>
        {feedback && (
          <p className={feedback.includes("Correct") ? "feedback-correct" : "feedback-incorrect"}>
            {feedback}
          </p>
        )}
      </form>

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
        <button onClick={handleBackCard} disabled={currentCardIndex === 0}>
          Back
        </button>
        <button onClick={handleNextCard} disabled={currentCardIndex === cardPairs.length - 1}>
          Next
        </button>
      </div>

    </div>
  )

}

export default App;