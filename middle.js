function getMiddle(s) {
  const len = s.length;
  const middle = Math.floor(len / 2);

  return len % 2 === 0
    ? s[middle - 1] + s[middle] // even length → return 2 middle chars
    : s[middle]; // odd length → return middle char
}
