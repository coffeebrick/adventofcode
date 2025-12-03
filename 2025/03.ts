import { readInput } from "../helpers";

export const puzzle = async () => {
  const input = await readInput(2025, 3);

  let puzzleOne = calculateJoltage(input, 2);
  console.log("puzzleOne", puzzleOne);

  let puzzleTwo = calculateJoltage(input, 12);
  console.log("puzzleTwo", puzzleTwo);
};

const calculateJoltage = (input: string, batteryCount: number) => {
  let output: number = 0;

  for (const line of input.split("\n")) {
    const highestJolts: number[] = [];
    const jolts = line.split("");

    // The index after the previous highest jolt.
    let startIndex = 0;

    for (let battery = 0; battery < batteryCount; battery++) {
      for (
        let i = startIndex;
        i < jolts.length - batteryCount + battery + 1;
        i++
      ) {
        const jolt = Number(jolts[i]);

        if (jolt > (highestJolts[battery] ?? 0)) {
          highestJolts[battery] = jolt;
          startIndex = i + 1;
        }
      }
    }

    output += Number(highestJolts.map((jolt) => String(jolt)).join(""));
  }

  return output;
};

if (require.main === module) {
  puzzle();
}
