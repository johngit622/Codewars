function generateHashtag(str) {
  if (!str || !str.trim()) return false; // empty input

  const hashtag =
    "#" +
    str
      .trim()
      .split(/\s+/) // split by one or more spaces
      .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
      .join("");

  return hashtag.length > 140 ? false : hashtag;
}
