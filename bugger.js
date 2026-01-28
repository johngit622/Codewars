function persistence(num) {
  let count = 0;

  while (num >= 10) {
    // while num has more than 1 digit
    num = num
      .toString()
      .split("")
      .reduce((acc, digit) => acc * Number(digit), 1);
    count++;
  }

  return count;
}
