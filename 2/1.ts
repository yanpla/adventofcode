const text = await Bun.file("input.txt").text();
const lines = text.split(",").filter((line) => line.trim().length > 0);

var sum = 0;
lines.forEach((line: string) => {
  const [lower, higher] = line.split("-");

  for (let i = parseInt(lower); i <= parseInt(higher); i++) {
    const numStr = i.toString();
    if (numStr.length % 2 == 1) continue;

    const mid = Math.floor(numStr.length / 2);
    const first = parseInt(numStr.slice(0, mid));
    const second = parseInt(numStr.slice(mid));

    if (first == second) sum += i;
  }
});

console.log(sum);
