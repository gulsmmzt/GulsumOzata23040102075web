export function readingToParagraphs(text = '') {
  return text
    .split('\n')
    .map((line) =>
      line
        .replace(/^#+\s*/, '')
        .replace(/^[-*]\s+/, '• ')
        .replace(/\*+/g, '')
        .replace(/#{2,}\s*/g, '')
        .trim()
    )
    .filter((line) => line && !/^[-_•\s]+$/.test(line));
}
