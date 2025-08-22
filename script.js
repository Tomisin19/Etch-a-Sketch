const gridContainer = document.getElementById("grid");

const btnGridSize = document.getElementById("btn");
const gridWidth = 960;

function createGrid(gridSize) {
  gridContainer.innerHTML = "";
  const squareSize = gridWidth / gridSize;

  for (let i = 0; i < gridSize * gridSize; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    gridContainer.appendChild(square);

    square.addEventListener("mouseover", function () {
      square.style.backgroundColor = "black";
    });
  }
}

btnGridSize.addEventListener("click", () => {
  let gridSize = parseInt(prompt("How many squares per side?"), 10);

  if (!isNaN(gridSize) && gridSize > 0) {
    createGrid(gridSize);
  } else if (gridSize > 100) {
    alert("Please keep your grize size less than or equal to 100 squares");
  } else {
    alert("Please enter a valid number!");
  }
});
