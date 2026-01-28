function toCamelCase(str) {
  return str
    .split(/[-_]/) // split by dash or underscore
    .map((word, index) => {
      if (index === 0) return word; // keep first word as is
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join("");
}
