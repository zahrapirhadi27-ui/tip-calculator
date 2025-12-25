const inputOne = document.getElementById("bill");
const inputTwo = document.getElementById("tip");
const button =document.getElementById ("button");
const sum = document.getElementById("total");
console.log(inputOne)
console.log(inputTwo)
console.log(button)
console.log(sum)
button.addEventListener("click", () => {
    const inputOnevalue = Number(inputOne.value);
    const inputTwovalue = Number(inputTwo.value);
    console.log(inputOnevalue);
    console.log(inputTwovalue);
    sum.textContent = inputOnevalue + inputTwovalue ;
});


