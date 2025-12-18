import { makeMatrix, type Matrix } from "./matrix.ts";

type Dataset = {
  columns: string[];
  dataMatrix: Matrix;
};

export async function openDataset(path: string): Promise<Dataset> {
  const file = await Deno.readTextFile(path);
  const dataset: Record<string, number>[] = JSON.parse(file);

  let uniqueColumns = new Set(Object.keys(dataset[0]));
  for (let i = 1; i < dataset.length; ++i) {
    const keys = new Set(Object.keys(dataset[i]));
    uniqueColumns = uniqueColumns.intersection(keys);
  }

  const columns = Array.from(uniqueColumns.keys());

  const dataMatrix = makeMatrix(dataset.length, uniqueColumns.size);
  for (let i = 0; i < dataset.length; ++i) {
    for (let j = 0; j < uniqueColumns.size; ++j) {
      dataMatrix[i][j] = dataset[i][columns[j]];
    }
  }

  return { columns, dataMatrix };
}
