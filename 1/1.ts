const text = await Bun.file("input.txt").text();
const lines = text.split("\n").filter((line) => line.trim().length > 0);

var location = 50;
var count = 0;
lines.forEach((line: string) => {
  const number = parseInt(line.slice(1));
  const direction = line.startsWith("L") ? -1 : 1;
  location = (location + direction * number) % 100;
  if (location === 0) {
    count += 1;
  }
});

console.log(count);
