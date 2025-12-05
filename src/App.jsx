import { useState } from 'react'
import './App.css'

function App() {
  
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSave = () => {
    localStorage.setItem('inputData', inputValue);
  };

  return (
    <>
      <input type="text" value={inputValue} onChange={handleInputChange} />
      <button onClick={handleSave}>Mentés</button>
    </>
  );
}

export default App
