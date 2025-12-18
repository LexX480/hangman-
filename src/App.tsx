import { useCallback, useEffect, useState } from 'react';
import words from './wordList.json';
import { HangmanDrawing } from './HangmanDrawing';

import { Keyboard } from './Keyboard';
import { Hangmanword } from './HangmanWord';

function getWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function App() {

  const [wordToGuess, setWordToGuess] = useState(getWord());

  const [gussedLetters, setGussedLetters] = useState<string[]>([]);

  const incorrectLetters = gussedLetters.filter(
    letter => !wordToGuess.includes(letter)
  );

  const isLoser = incorrectLetters.length >= 6;
  const isWinner = wordToGuess
    .split("").every(letter => gussedLetters.includes(letter));


  const addGussedLetter = useCallback((letter: string) => {
    if (gussedLetters.includes(letter) || isWinner || isLoser) return;

    setGussedLetters(currentLetters => [...currentLetters, letter]);
  }, [gussedLetters, isWinner, isLoser]);




  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (!key.match(/^[a-z]$/)) return;

      e.preventDefault();
      addGussedLetter(key);
    }

    document.addEventListener("keypress", handler);

    return () => {
      document.removeEventListener("keypress", handler);
    }
  }, [gussedLetters])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      if (key !== "Enter") return

      e.preventDefault()
      setGussedLetters([])
      setWordToGuess(getWord())
    }

    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }
  }, [])

  console.log(wordToGuess);

  return (
    <div style={{
      maxWidth: "800px",
      display: "flex",
      flexDirection: "column",
      gap: "2rem",
      margin: "0 auto",
      alignItems: "center"
    }}>

      <div style={{ fontSize: "2rem", textAlign: "center" }}>
        {isWinner && "You Win! - Refresh to try again"}
        {isLoser && "You Lose! - Refresh to try again"}
      </div>

      <HangmanDrawing numberOfGuesses={incorrectLetters.length} />

      <Hangmanword reveal={isLoser} gussedLetters={gussedLetters} wordToGuess={wordToGuess} />

      <div style={{ alignSelf: "stretch", }}>
        <Keyboard
          disabled={isWinner || isLoser}
          activeLetters={gussedLetters.filter(letter => wordToGuess.includes(letter))}

          inactiveLetters={incorrectLetters}

          addGussedLetter={addGussedLetter}
        />
      </div>


    </div>
  )
}

export default App