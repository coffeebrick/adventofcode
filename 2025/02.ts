import { match } from "node:assert/strict";
import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 2);

  let puzzleOne = 0;
  let puzzleTwo = 0;

  for (const range of input.split(",")) {
    const [start, end] = range.split("-") as [string, string];

    for (let i = Number(start); i <= Number(end); i++) {
      const productId = String(i);
      const firstPart = productId.slice(0, productId.length / 2);
      const secondPart = productId.slice(
        productId.length / 2,
        productId.length,
      );

      if (firstPart === secondPart) {
        puzzleOne += i;
      }

      for (const m of productId.matchAll(/^(.+)(?:\1)+$/g)) {
        puzzleTwo += Number(m[0]);
      }
    }
  }

  console.log("puzzle 1", puzzleOne);
  console.log("puzzle 2", puzzleTwo);
};

if (require.main === module) {
  puzzle();
}
