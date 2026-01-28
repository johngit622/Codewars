function XO(str) {
  let xCount = 0;
  let oCount = 0;
  str = str.toLowerCase();

  for (let char of str) {
    if (char === "x") xCount++;
    if (char === "o") oCount++;
  }

  return xCount === oCount;
}
