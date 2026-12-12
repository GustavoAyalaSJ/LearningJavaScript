/*
function randoColorfc() {

    const btnRandomize = document.getElementById('colour-randomize');
    const displayColor = document.getElementById('displaycolor');

    const colors = ['red', 'green', 'blue', 'purple', 'yellow', 'orange', 'pink', 'teal', 'black'];

    function randoColorfc() {
        const randomIndex = Math.floor(Math.random() * colors.length);
        const selectedColor = colors[randomIndex];

        document.body.style.backgroundColor = selectedColor;
        displayColor.textContent = selectedColor;

        if(selectedColor === 'black' || selectedColor === 'purple'){
            displayColor.style.color = '#ffffff';
        } else {
            displayColor.style.color = '#000000';
        }
    }

    btnRandomize.addEventListener('click', randoColorfc);
}
*/

const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
const btnRandomize = document.getElementById("colour-randomize");
const displayColor = document.getElementById("displaycolor");

btnRandomize.addEventListener("click", function () {
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
        hexColor += hex[getRandomNumber()];
    }

    displayColor.textContent = hexColor;
    document.body.style.backgroundColor = hexColor;
});

function getRandomNumber() {
    return Math.floor(Math.random() * hex.length);
}