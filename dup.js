function duplicateCount(text) {
  text = text.toLowerCase();
  const counts = {};
  let duplicates = 0;

  for (let char of text) {
    counts[char] = (counts[char] || 0) + 1;
  }

  for (let char in counts) {
    if (counts[char] > 1) duplicates++;
  }

  return duplicates;
}
