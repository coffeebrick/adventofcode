import fs from "node:fs/promises";

export const readInput = async (year: number, day: number) => {
  try {
    const data = await fs.readFile(
      `./${year}/inputs/${("0" + day).substring(day.toString().length - 1)}.txt`,
      {
        encoding: "utf8",
      },
    );

    if (data) {
      return data;
    }
  } catch (e) {
    console.error(e);
  }

  return "";
};
