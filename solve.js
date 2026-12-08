
export class Sudoku {
  constructor(grid) {
    // Make a copy so that the original matrix is not modified
    this.grid = grid.map(row => [...row]);
  }

  printMatrix() {
    this.grid.forEach(row => console.log(row.join(" ")));
  }

  // Check whether placing num at [row][col] is legal
  isSafe(row, col, num) {

    // Check row
    for (let i = 0; i < 9; i++) {
      if (this.grid[row][i] === num) {
        return false;
      }
    }

    // Check column
    for (let i = 0; i < 9; i++) {
      if (this.grid[i][col] === num) {
        return false;
      }
    }

    // Find the top-left corner of the 3x3 box
    const startRow = row - (row % 3);
    const startCol = col - (col % 3);

    // Check 3x3 box
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {

        if (this.grid[startRow + i][startCol + j] === num) {
          return false;
        }

      }
    }

    return true;
  }

  // Validate the numbers that were already entered
  isValidGrid() {

    for (let row = 0; row < 9; row++) {

      for (let col = 0; col < 9; col++) {

        const num = this.grid[row][col];

        // Ignore empty cells
        if (num === 0) {
          continue;
        }

        // Temporarily remove the number so isSafe()
        // doesn't find the number itself
        this.grid[row][col] = 0;

        const safe = this.isSafe(row, col, num);

        // Put the number back
        this.grid[row][col] = num;

        if (!safe) {
          return false;
        }
      }
    }

    return true;
  }

  solve(row = 0, col = 0) {

    // We've reached the end of the grid
    if (row === 9) {
      return true;
    }

    // Move to the next row
    if (col === 9) {
      return this.solve(row + 1, 0);
    }

    // If this cell already contains a number,
    // move to the next cell
    if (this.grid[row][col] !== 0) {
      return this.solve(row, col + 1);
    }

    // Try numbers 1 through 9
    for (let num = 1; num <= 9; num++) {

      // Check whether the number is legal
      if (this.isSafe(row, col, num)) {

        // Place the number
        this.grid[row][col] = num;

        // Recursively try to solve the rest
        if (this.solve(row, col + 1)) {
          return true;
        }

        // The choice didn't work.
        // Remove it and try the next number.
        this.grid[row][col] = 0;
      }
    }

    // None of the numbers 1-9 worked.
    // Backtrack to the previous cell.
    return false;
  }
}


/*

// main matrix 
let matrix = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
]; 

const solver = new Sudoku(matrix); 
solver.solve();
solver.printMatrix();
*/
