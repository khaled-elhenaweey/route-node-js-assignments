// Part3: Bonus:
var createCounter = function (init) {
  let current = init;
  const result = {
    increment: () => ++current,
    decrement: () => --current,
    reset: () => (current = init),
  };
  return result;
};
