function highAndLow(numbers) {
  const nums = numbers.split(" ").map(Number); // convert strings to numbers
  const max = Math.max(...nums);
  const min = Math.min(...nums);
  return `${max} ${min}`;
}
