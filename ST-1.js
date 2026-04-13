function generatePattern() {
  let n = document.getElementById("InputNumber").value;
  let outputDiv = document.getElementById("output");
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
      for (let j = 1; j <= i; j++) {
      row += j;
    }
    result += row + "\n";
  }

  outputDiv.innerText = result;
}
