let num = 4;
let size = num * 2 - 1;

for (let i = 0; i < size; i++) {
  let row = "";

  for (let j = 0; j < size; j++) {
    let top = i;
    let left = j;
    let bottom = size - 1 - i;
    let right = size - 1 - j;

    let min = Math.min(top, left, bottom, right);
    row += (num - min) + " ";
  }

  console.log(row);
}