import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 6);

  let puzzleOne = 0;
  let puzzleTwo = 0;

  const lines = input.split("\n");

  const operators = Array.from(
    lines.splice(lines.length - 1, 1)[0]!.matchAll(/(([\+\*])\s*)/gi),
  ).map((match) => [match[1], match[2]]);

  const outputsPuzzleOne: number[] = [];
  const outputsPuzzleTwo: string[][] = [];

  for (let i = 0; i < lines.length; i++) {
    if (lines[i] === "") {
      continue;
    }

    let start = 0;
    let j = 0;
    for (const operator of operators) {
      const numberAsString: string = lines[i]!.slice(
        start,
        start + operator[0]!.length,
      );
      start += operator[0]!.length;

      if (!outputsPuzzleOne[j]) {
        outputsPuzzleOne[j] = operator![1] === "+" ? 0 : 1;
      }

      if (operator![1] === "+") {
        outputsPuzzleOne[j]! += Number(numberAsString);
      } else {
        outputsPuzzleOne[j]! *= Number(numberAsString);
      }

      if (!outputsPuzzleTwo[j]) {
        outputsPuzzleTwo[j] = [];
      }

      numberAsString.split("").forEach((n, index) => {
        if (!outputsPuzzleTwo[j]![index]!) {
          outputsPuzzleTwo[j]![index]! = "";
        }

        if (Number(n)) {
          outputsPuzzleTwo[j]![index]! += n;
        }
      });

      j++;
    }
  }

  puzzleOne = outputsPuzzleOne.reduce((acc, cur) => acc + cur);
  puzzleTwo = outputsPuzzleTwo.reduce((total, current, index) => {
    const subtotal = Number(
      current.reduce((combined, n, i) => {
        if (i === 0) {
          combined = operators[index]![1] === "+" ? 0 : 1;
        }

        if (n === "") {
          return combined;
        }

        if (operators[index]![1] === "+") {
          combined += Number(n);
        } else {
          combined *= Number(n);
        }

        return combined;
      }, 0),
    );

    return total + subtotal;
  }, 0);

  console.log("puzzleOne", puzzleOne);
  console.log("puzzleTwo", puzzleTwo);
};

if (require.main === module) {
  puzzle();
}
