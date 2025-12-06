import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 5);

  let puzzleOne = 0;
  let puzzleTwo = 0;

  const parts = input.split("\n\n");
  const database = parts[0]!
    .split("\n")
    .map((item) => item.split("-").map((item) => Number(item)));
  const ingredients = parts[1]!.split("\n").map((item) => Number(item));

  for (const ingredient of ingredients) {
    for (const record of database) {
      if (ingredient >= record[0]! && ingredient <= record[1]!) {
        puzzleOne++;
        break;
      }
    }
  }

  let i = 0;

  while (i < database.length) {
    const record: number[] = database[i]!;

    let range = record[1]! - record[0]! + 1;

    // Check all previous ranges.
    for (let j = 0; j < i; j++) {
      const previousRecord: number[] = database[j]!;

      if (
        record[0]! <= previousRecord[1]! &&
        record[1]! >= previousRecord[1]!
      ) {
        // Overlap on start
        range -= previousRecord[1]! - record[0]! + 1;

        if (record[0]! < previousRecord[0]!) {
          database.push([record[0]!, previousRecord[0]! - 1]);
        }

        record[0] = database[i]![0] = previousRecord[1]! + 1;
      }

      // Overlap on end
      if (
        record[1]! >= previousRecord[0]! &&
        record[0]! <= previousRecord[0]!
      ) {
        range -= record[1]! - previousRecord[0]! + 1;

        record[1] = database[i]![1] = previousRecord[0]! - 1;
      }

      if (
        record[0]! >= previousRecord[0]! &&
        record[1]! <= previousRecord[1]!
      ) {
        range = 0;

        record[0] = record[1] = 0;

        break;
      }
    }

    puzzleTwo += Math.max(0, range);

    i++;
  }

  console.log("puzzleOne", puzzleOne);
  console.log("puzzleTwo", puzzleTwo);
};

if (require.main === module) {
  puzzle();
}
