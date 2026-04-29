function getPermutations(arr) {
  const result = [];

  function permute(current, remaining) {
    if (remaining.length === 0) {
      console.log(current.join('')); // Joins numbers into a single string like 1234
      return;
    }

    for (let i = 0; i < remaining.length; i++) {
      const next = current.concat(remaining[i]);
      const leftovers = remaining.slice(0, i).concat(remaining.slice(i + 1));
      permute(next, leftovers);
    }
  }

  permute([], arr);
}

getPermutations([1, 2, 3, 4]);
