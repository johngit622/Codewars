function cakes(recipe, available) {
  let maxCakes = Infinity;

  for (let ingredient in recipe) {
    if (!available[ingredient]) return 0; // ingredient missing
    const possible = Math.floor(available[ingredient] / recipe[ingredient]);
    if (possible < maxCakes) maxCakes = possible;
  }

  return maxCakes;
}
