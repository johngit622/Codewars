function findNb(m) {
  let n = 0;
  let total = 0;

  while (total < m) {
    n++;
    total += Math.pow(n, 3); // add the next cube
  }

  return total === m ? n : -1;
}
