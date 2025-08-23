const gridContainer = document.getElementById("grid");

const btnGridSize = document.getElementById("btn");
const gridWidth = 960;
const colorPicker = document.getElementById("favcolor");

const increaseShd = document.getElementById("increaseShd");
const decreaseShd = document.getElementById("decreaseShd");
let increase = false;
let decrease = false;

increaseShd.addEventListener("click", () => {
  increase = !increase;
  increaseShd.classList.toggle("active");
});

decreaseShd.addEventListener("click", () => {
  decrease = !decrease;
  decreaseShd.classList.toggle("active");
});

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
      if (eraseMode) {
        square.style.backgroundColor = "white";
      } else if (rgbMode) {
        const randomColor = Math.floor(Math.random() * rgbArr.length);
        const rgbColor = rgbArr[randomColor];
        square.style.backgroundColor = rgbColor;
      } else if (increase) {
        square.style.opacity += 0.2;
      } else if (decrease) {
        square.style.opacity -= 0.2;
      } else {
        square.style.backgroundColor = colorPicker.value;
        square.style.border = "none";
      }
    });
  }
}

const eraseBtn = document.getElementById("eraseBtn");
let eraseMode = false;

eraseBtn.addEventListener("click", () => {
  eraseMode = !eraseMode;
  eraseBtn.classList.toggle("active");
});

const input = document.getElementById("grdSize");

btnGridSize.addEventListener("click", () => {
  const gridSize = input.value;

  if (gridSize > 0 && gridSize <= 100) {
    createGrid(gridSize);
  } else {
    alert("Please enter a grid size between 0 and 100!");
  }
});

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
  reset();
});

function reset() {
  gridContainer.innerHTML = "";
}

const rgbBtn = document.getElementById("rgb");
let rgbMode = false;

const rgbArr = [
  "#FF0000",
  "#FFA500",
  "#FFFF00",
  "#008000",
  "#0000FF",
  "#4B0082",
  "#EE82EE",
];

rgbBtn.addEventListener("click", () => {
  rgbMode = !rgbMode;
  rgbBtn.classList.toggle("active");
});
