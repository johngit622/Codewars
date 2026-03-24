Array.prototype.sameStructureAs = function (other) {
  if (!Array.isArray(other) || this.length != other.length) return false;

  for (var i = 0; i < this.length; ++i) {
    if (Array.isArray(this[i])) {
      if (!this[i].sameStructureAs(other[i])) {
        return false;
      }
    } else if (Array.isArray(other[i])) {
      return false;
    }
  }

  return true;
};

// Example usage
console.log([1, 2, 3].sameStructureAs([1, 2, 3])); // true
console.log([1, [2]].sameStructureAs([1, [2]])); // true
console.log([1, [2]].sameStructureAs([1, 2])); // false
