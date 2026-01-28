function queueTime(customers, n) {
  if (customers.length === 0) return 0; // no customers

  const tills = Array(n).fill(0); // initialize tills with 0

  for (let time of customers) {
    // assign the customer to the till that will be free the earliest
    const idx = tills.indexOf(Math.min(...tills));
    tills[idx] += time;
  }

  return Math.max(...tills); // total time = the till that finishes last
}
