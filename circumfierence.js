//console.log("JS loaded");

const radiusInput = document.getElementById("radiusInput");
const calcButton = document.getElementById("calcButton");
const outputContainer = document.getElementById("output");



calcButton.addEventListener('click', handleClick);

function handleClick(){
    outputContainer.innerText = radiusInput.value;
    console.log(radiusInput.value);
}