function alphanumeric(string) {
  return /^[a-zA-Z0-9]+$/.test(string);
}

if (require.main === module) {
  console.log(alphanumeric("abc123")); // true
  console.log(alphanumeric("abc 123")); // false
}
