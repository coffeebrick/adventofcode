import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 4);

  const matrix = buildMatrix(input);

  let puzzleOne = solveMatrix(matrix);
  let puzzleTwo = solveMatrix(matrix, true);

  console.log("puzzleOne", puzzleOne);
  console.log("puzzleTwo", puzzleTwo);
};

const solveMatrix = (matrix: string[][], removal: boolean = false) => {
  let output = 0;

  const newMatrix = structuredClone(matrix);

  for (let y = 0; y < matrix.length; y++) {
    for (let x = 0; x < matrix[y]!.length; x++) {
      const row = matrix[y]!;
      const previousRow = matrix[y - 1];
      const nextRow = matrix[y + 1];
      const roll = row[x];

      if (roll !== "@") {
        continue;
      }

      const adjecentSides = [
        previousRow?.[x - 1] ?? null,
        previousRow?.[x] ?? null,
        previousRow?.[x + 1] ?? null,
        row[x - 1] ?? null,
        null,
        row[x + 1] ?? null,
        nextRow?.[x - 1] ?? null,
        nextRow?.[x] ?? null,
        nextRow?.[x + 1] ?? null,
      ];

      if (adjecentSides.filter((side) => side === "@").length < 4) {
        output++;
        newMatrix[y]![x] = "x";
      }
    }
  }

  if (output > 0 && removal) {
    output += solveMatrix(newMatrix, removal);
  }

  return output;
};

const buildMatrix = (input: string) => {
  const matrix: string[][] = [];

  const lines: string[] = input.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const rolls: string[] = (lines[i] as string).split("");

    matrix[i] = [];

    for (let j = 0; j < rolls.length; j++) {
      matrix[i]![j] = rolls[j] as string;
    }
  }

  return matrix;
};

if (require.main === module) {
  puzzle();
}
