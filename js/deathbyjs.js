//STEP 1
// Write a JavaScript function that returns a passed string with letters in alphabetical order. Assume punctuation and number symbols are not included in the passed-in string.

// Sample Data and Output
// Example string: 'webmaster'
// Expected Output: 'abeemrstw'
// function alphabetOrder(str) {
//     return str.split('').sort().join('');
// }

// console.log(alphabetOrder('webmaster'));

//STEP 2
// Write a JavaScript function that accepts a string as a parameter and converts the first letter of each word of the string to upper case.

// Sample Data and Output
// Example string: 'the quick brown fox'
// Expected Output: 'The Quick Brown Fox'
// function capitalizeWords(str) {
//     return str.split(' ').map(word =>
//         word.charAt(0).toUpperCase() + word.slice(1)
//     ).join(' ');
// }

// console.log(capitalizeWords('the quick brown fox')); 

//STEP 3
// Write a JavaScript function that accepts a string as a parameter and counts the number of vowels within the string.

// Sample Data and Output
// Example string: 'The quick brown fox'
// Expected Output: 5
// function countVowels(str) {
//     const vowels = 'aeiouAEIOU';
//     let count = 0;

//     for (let i = 0; i < str.length; i++) {
//         if (vowels.includes(str[i])) {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countVowels('The quick brown fox')); 

//STEP 4
// Write a JavaScript function that generates a string id (specified length) of random characters.

// Sample Data and Output
// Expected Output: RCv1SBUC or PmJkc2Y2 or nIi5L0FA
// function generateRandomId(length = 8) {
//     const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
//     let result = '';

//     for (let i = 0; i < length; i++) {
//         result += characters.charAt(Math.floor(Math.random() * characters.length));
//     }

//     return result;
// }

// console.log(generateRandomId()); 

//STEP 5
// Write a JavaScript function that accepts a list of country names as input and returns the longest country name as output.

// Sample Data and Output
// Sample function: Longest_Country_Name(["Australia", "Germany", "United States of America"])
// Expected output: "United States of America"
// function Longest_Country_Name(countryNames) {
//     let longest = '';

//     for (let i = 0; i < countryNames.length; i++) {
//         if (countryNames[i].length > longest.length) {
//             longest = countryNames[i];
//         }
//     }

//     return longest;
// }

// console.log(Longest_Country_Name(["Australia", "Germany", "United States of America"])); 