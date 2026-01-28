function pigIt(str) {
  return str
    .split(" ") // split sentence into words
    .map((word) => {
      // check if it's a word (letters only)
      if (/^[a-zA-Z]+$/.test(word)) {
        return word.slice(1) + word[0] + "ay";
      }
      return word; // punctuation remains unchanged
    })
    .join(" "); // join words back into a string
}
