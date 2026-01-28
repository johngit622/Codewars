function digPow(n, p) {
  let sum = 0;
  const digits = n.toString().split("");

  for (let i = 0; i < digits.length; i++) {
    sum += Math.pow(Number(digits[i]), p + i);
  }

  return sum % n === 0 ? sum / n : -1;
}
