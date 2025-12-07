import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 7);

  let puzzleOne = 0;
  let puzzleTwo = 0;

  const lines = input.split("\n");

  const timelines: number[] = new Array(lines[0]!.split("").length).fill(0);

  for (let y = 0; y < lines.length; y++) {
    const columns = lines[y]!.split("");

    for (let x = 0; x < columns.length; x++) {
      if (columns[x] === "S") {
        timelines[x] = 1;
      }

      if (columns[x] === "^" && timelines[x] !== 0) {
        timelines[x - 1]! += timelines[x]!;
        timelines[x + 1]! += timelines[x]!;
        timelines[x] = 0;

        puzzleOne++;
      }
    }
  }

  puzzleTwo = timelines.reduce((total, current) => total + current);

  console.log("puzzleOne", puzzleOne);
  console.log("puzzleTwo", puzzleTwo);
};

if (require.main === module) {
  puzzle();
}
