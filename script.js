// Create the button
const getSumBtn = document.createElement("button");
getSumBtn.textContent = "Get Total Price";
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Select all price cells (using .prices as per instructions)
  const prices = document.querySelectorAll(".prices, .price"); // works for both

  let total = 0;
  prices.forEach(cell => {
    total += parseFloat(cell.textContent) || 0;
  });

  const table = document.querySelector("table");

  // Check if a total row already exists
  let existingTotalRow = document.getElementById("total-row");

  if (existingTotalRow) {
    // Update existing total
    existingTotalRow.firstChild.textContent = `Total Price: Rs ${total}`;
  } else {
    // Create a new row and cell
    const newRow = document.createElement("tr");
    newRow.id = "total-row";
    const newCell = document.createElement("td");

    // Make it span both columns
    newCell.colSpan = 2;
    newCell.textContent = `Total Price: Rs ${total}`;

    newRow.appendChild(newCell);
    table.appendChild(newRow);
  }
};

// Attach event listener
getSumBtn.addEventListener("click", getSum);
