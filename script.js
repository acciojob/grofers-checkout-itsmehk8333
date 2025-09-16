// Create the button
const getSumBtn = document.createElement("button");
getSumBtn.textContent = "Get Total Price";
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Select all price cells
  const prices = document.querySelectorAll(".price");

  let total = 0;
  prices.forEach(cell => {
    total += parseFloat(cell.textContent) || 0;
  });

  // Create a new row and cell
  const newRow = document.createElement("tr");
  const newCell = document.createElement("td");

  // Make it span both columns
  newCell.colSpan = 2;
  newCell.textContent = `Total Price: Rs ${total}`;

  newRow.appendChild(newCell);

  // Append the new row to the table
  document.querySelector("table").appendChild(newRow);

  // Disable the button so multiple rows don’t keep adding
  getSumBtn.disabled = true;
};

// Attach event listener
getSumBtn.addEventListener("click", getSum);
