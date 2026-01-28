function spinWords(sentence) {
  return sentence
    .split(" ") // split the sentence into words
    .map((word) =>
      word.length >= 5 ? word.split("").reverse().join("") : word,
    ) // reverse words >= 5 letters
    .join(" "); // join back into a sentence
}
