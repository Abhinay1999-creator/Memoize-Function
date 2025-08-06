function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache[key]) {
      console.log('From cache');
      return cache[key];
    }
    console.log('Calculating...');
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

// Expensive function
function slowAdd(a, b) {
  // Simulate delay
  for (let i = 0; i < 1e8; i++) {}
  return a + b;
}

const memoizedAdd = memoize(slowAdd);

console.log(memoizedAdd(5, 10)); // Calculates
console.log(memoizedAdd(5, 10)); // From cache (fast)
