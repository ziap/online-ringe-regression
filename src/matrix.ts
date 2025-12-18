export type Matrix = Float64Array[];

export function makeMatrix(nRows: number, nCols: number): Matrix {
  const buffer = new Float64Array(nRows * nCols);
  const result = new Array<Float64Array>(nRows);
  for (let i = 0; i < nRows; ++i) {
    result[i] = buffer.subarray(nCols * i, nCols * i + nCols);
  }
  return result;
}

export function makeTriangular(nRows: number): Matrix {
  const buffer = new Float64Array((nRows * (nRows + 1)) >>> 1);
  const result = new Array<Float64Array>(nRows);
  let ptr = 0;
  for (let i = 0; i < nRows; ++i) {
    const len = nRows - i;
    result[i] = buffer.subarray(ptr, ptr + len);
    ptr += len;
  }
  return result;
}
