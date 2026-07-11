// Array to store values
let array = [];

const arrayContainer = document.getElementById("arrayContainer");
const generateBtn = document.getElementById("generateBtn");
const arrayInput = document.getElementById("arrayInput");

function generateRandomArray(){
  array = [];
  for(let i=0; i<10; i++){
    array.push(Math.floor(Math.random() * 100) + 1);
  }
  displayArray();
}

function displayArray(){
  arrayContainer.innerHTML = "";

  array.forEach((value) => {
    const box = document.createElement("div");
    box.classList.add("box");
    box.innerText = value;
    arrayContainer.appendChild(box);
  });
}

arrayInput.addEventListener("change",() => {
  const values = arrayInput.value.split(",").map(Number).filter(num => !isNaN(num));
  if(values.length > 0){
    array = values;
    displayArray();
  }
});



generateBtn.addEventListener("click",generateRandomArray);

generateRandomArray();