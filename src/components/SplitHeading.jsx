function SplitHeading({ lines, className = '', level = 'h2', emphasisLine = -1 }) {
  const Heading = level
  const label = lines.join(' ')

  return (
    <Heading className={`split-heading ${className}`.trim()} aria-label={label}>
      <span className="split-lines" aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span
            className={`split-line${lineIndex === emphasisLine ? ' split-emphasis' : ''}`}
            key={`${line}-${lineIndex}`}
          >
            {line.split(' ').map((word, wordIndex) => (
              <span className="split-word" key={`${word}-${wordIndex}`}>
                {Array.from(word).map((character, characterIndex) => (
                  <span className="split-char" key={`${character}-${characterIndex}`}>
                    {character}
                  </span>
                ))}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Heading>
  )
}

export default SplitHeading
