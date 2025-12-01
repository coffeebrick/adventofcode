import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 1);

  let dialPosition = 50;
  let puzzleOne = 0;
  let puzzleTwo = 0;

  for (const line of input.split("\n")) {
    if (line.startsWith("L")) {
      for (let i = 0; i < Number(line.substring(1)); i++) {
        dialPosition--;

        if (dialPosition === -1) {
          dialPosition = 99;
        }

        if (dialPosition === 0) {
          puzzleTwo++;
        }
      }
    } else if (line.startsWith("R")) {
      for (let i = 0; i < Number(line.substring(1)); i++) {
        dialPosition++;

        if (dialPosition === 100) {
          dialPosition = 0;
        }

        if (dialPosition === 0) {
          puzzleTwo++;
        }
      }
    }

    if (dialPosition === 0) {
      puzzleOne++;
    }
  }

  console.log("puzzle 1", puzzleOne);
  console.log("puzzle 2", puzzleTwo);
};

if (require.main === module) {
  puzzle();
}
