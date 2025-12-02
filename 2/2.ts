const text = await Bun.file("input.txt").text();
const lines = text.split(",").filter((line) => line.trim().length > 0);

var sum = 0;
lines.forEach((line: string) => {
  const [lower, higher] = line.split("-");

  for (let i = parseInt(lower); i <= parseInt(higher); i++) {
    const numStr = i.toString();
    for (let patternLen = 1; patternLen <= numStr.length / 2; patternLen++) {
      const sequence = numStr.slice(0, patternLen);
      if (sequence.repeat(numStr.length / patternLen) === numStr) {
        sum += i;
        break;
      }
    }
  }
});

console.log(sum);
