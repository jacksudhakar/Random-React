import logo from './logo.svg';
import "./App.css";
import { useState } from 'react';
import { render } from '@testing-library/react';

function App() {
  const [num, setNum] = useState(0);

  function randomNumberInRange(min, maz) {
    
    return Math.floor(Math.random()*99)
  }

  const handleClick = () => {
    setNum(randomNumberInRange(1,100));
  };


  return (
    <div className="container">
      <div className="card">
      <h1>Random Number</h1>
      <p>Generate a random number in the range of 0 to 100</p>
      <h2>{num}</h2>
      <button onClick={handleClick}>Generate</button>
      </div>
    
    </div>
  )
}

export default App;


