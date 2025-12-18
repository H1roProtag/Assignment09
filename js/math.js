//STEP 1
// Create an application that prompts the user for a number. Regardless of whether they enter a negative or positive number, make sure to display the positive version of that number in the console window. If I enter -15 in the prompt and -15 is displayed in the console window, you did this one wrong.
// function getPositiveNumber() {
//     const userInput = prompt("Enter a number:");
//     const number = parseFloat(userInput);
//     const positiveNumber = Math.abs(number);
//     console.log(positiveNumber);
//     return positiveNumber;
// }
// getPositiveNumber();

//STEP 2
// Create an application that prompts the user for a floating point value (decimal). Store the result of that input in a variable and then round it up to the nearest whole number. Display the result within a console window.
// function roundUpDecimal() {
//     const userInput = prompt("Enter a decimal number:");
//     const decimalNumber = parseFloat(userInput);
//     const roundedUp = Math.ceil(decimalNumber);
//     console.log(roundedUp);
//     return roundedUp;
// }
// roundUpDecimal();

//STEP 3
// Create an application that prompts the user for a floating point value (decimal). Store the result of that input in a variable and then round it down to the nearest whole number. Display the result within a console window.
// function roundDownDecimal() {
//     const userInput = prompt("Enter a decimal number:");
//     const decimalNumber = parseFloat(userInput);
//     const roundedDown = Math.floor(decimalNumber);
//     console.log(roundedDown);
//     return roundedDown;
// }
// roundDownDecimal();

//STEP 4
// Create an application that prompts the user for 5 numbers. Ask them to comma delimit each number so you get 1,2,3,4,5 for example. Store the result of that input in a variable and then find the largest and smallest numbers in that list. Display both of those numbers within a console window.
// function findMinMaxNumbers() {
//     const userInput = prompt("Enter 5 numbers, comma delimited (e.g., 1,2,3,4,5):");
//     const numbersArray = userInput.split(',').map(Number);

//     const maxNumber = Math.max(...numbersArray);
//     const minNumber = Math.min(...numbersArray);

//     console.log(`Largest number: ${maxNumber}, Smallest number: ${minNumber}`);

//     return { max: maxNumber, min: minNumber };
// }
// findMinMaxNumbers(); 

//STEP 5
// Create an application that prompts the user for a number. Now find the square root of that number and display the result within a console window.
// function findSquareRoot() {
//     const userInput = prompt("Enter a number:");
//     const number = parseFloat(userInput);
//     const squareRoot = Math.sqrt(number);
//     console.log(squareRoot);
//     return squareRoot;
// }
// findSquareRoot();