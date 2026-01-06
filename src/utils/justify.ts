const LINE_LENGTH = 80;

export function justifyText(text: string): string {
  if (!text || text.trim().length === 0) {
    return text;
  }

  const paragraphs = text.split('\n');
  const justifiedParagraphs: string[] = [];

  for (const paragraph of paragraphs) {
    if (paragraph.trim().length === 0) {
      justifiedParagraphs.push('');
      continue;
    }

    const words = paragraph.trim().split(/\s+/);
    const lines = groupWordsIntoLines(words);
    const justifiedLines = lines.map((line, index) => {
      const isLastLine = index === lines.length - 1;
      return isLastLine ? leftAlign(line) : justifyLine(line);
    });

    justifiedParagraphs.push(...justifiedLines);
  }

  return justifiedParagraphs.join('\n');
}

function groupWordsIntoLines(words: string[]): string[][] {
  const lines: string[][] = [];
  let currentLine: string[] = [];
  let currentLength = 0;

  for (const word of words) {
    const wordLength = word.length;
    const spaceNeeded = currentLine.length > 0 ? 1 : 0;
    const totalLength = currentLength + spaceNeeded + wordLength;

    if (totalLength <= LINE_LENGTH) {
      currentLine.push(word);
      currentLength += spaceNeeded + wordLength;
    } else {
      if (currentLine.length > 0) {
        lines.push(currentLine);
      }
      currentLine = [word];
      currentLength = wordLength;
    }
  }

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  return lines;
}

function justifyLine(words: string[]): string {
  if (words.length === 1) {
    return leftAlign(words);
  }

  const totalWordsLength = words.reduce((sum, word) => sum + word.length, 0);
  const totalSpaces = LINE_LENGTH - totalWordsLength;
  const gaps = words.length - 1;
  const spacesPerGap = Math.floor(totalSpaces / gaps);
  const extraSpaces = totalSpaces % gaps;

  let result = '';
  for (let i = 0; i < words.length; i++) {
    result += words[i];
    if (i < words.length - 1) {
      const spaces = spacesPerGap + (i < extraSpaces ? 1 : 0);
      result += ' '.repeat(spaces);
    }
  }

  return result;
}

function leftAlign(words: string[]): string {
  return words.join(' ');
}

export function countWords(text: string): number {
  if (!text || text.trim().length === 0) {
    return 0;
  }
  return text.trim().split(/\s+/).length;
}
