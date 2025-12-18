type HangmanwordProps = {
  wordToGuess: string
  gussedLetters: string[]
  reveal?: boolean
}

export function Hangmanword({ wordToGuess, gussedLetters, reveal = false }: HangmanwordProps) {

  return (
    <div style={{
      display: "flex",
      gap: ".25em",
      fontSize: "6rem",
      textTransform: "uppercase",
      fontFamily: "monospace",
    }}>

      {wordToGuess.split("").map((letter, index) => (
        <span key={index} style={{ borderBottom: "5px solid black" }}>
          <span style={{
            visibility: gussedLetters.includes(letter) || reveal ? "visible" : "hidden",
            color: !gussedLetters.includes(letter) && reveal ? "red" : "black"
          }}>
            {letter}
          </span>
        </span>))}

    </div>
  )
} 