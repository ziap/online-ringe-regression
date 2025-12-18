import CholeskySolver from "./CholeskySolver.ts";
import { openDataset } from "./dataset.ts";

const dataset = await openDataset("dataset/winequality-white.json");

const nFeatures = dataset.columns.length - 1;
const solver = CholeskySolver.init(nFeatures + 1, 1, 1e-10);
for (const row of dataset.dataMatrix) {
  const x = row.slice();
  x[nFeatures] = 1;
  solver.update(x, row.slice(nFeatures));
}

const W = solver.solve();

const params = {};
for (let i = 0; i < nFeatures; ++i) {
  params[dataset.columns[i]] = W[0][i].toFixed(4);
}
params["bias"] = W[0][nFeatures].toFixed(4);
console.table(params);

let sae = 0;
for (const row of dataset.dataMatrix) {
  let y_hat = W[0][nFeatures];
  for (let i = 0; i < nFeatures; ++i) {
    y_hat += row[i] * W[0][i];
  }

  sae += Math.abs(row[nFeatures] - y_hat);
}

const mae = sae / dataset.dataMatrix.length;
console.log(mae);
