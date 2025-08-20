// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

function reversingString(string) {
  return string.split("").reverse().join("");
}
console.log(reversingString("hello"));

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function countingVowels(string) {
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let letter of string) {
    if (vowels.includes(letter)) {
      count++;
    }
  }
  return count;
}

console.log(countingVowels("programming"));
// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

function palindromeCheck(string) {
  let reversed = string.split("").reverse().join("");
  return string === reversed;
}
console.log(palindromeCheck("madam"));
console.log(palindromeCheck("hello"));

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
function findMax(array) {
  return Math.max(...array);
}
console.log(findMax([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.
function removingDuplicates(array) {
  return [...new Set(array)];
}
console.log(removingDuplicates([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

function sumUpArray(array) {
  let sum = 0;
  for (let num of array) {
    sum += num;
  }
  return sum;
}
console.log(sumUpArray([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.
function findingEvens(array) {
  let evens = [];
  for (let num of array) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}
console.log(findingEvens([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

function capitalizingWords(string) {
  let words = string.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}
console.log(capitalizingWords("hello world"));

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

function factorialNum(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorialNum(5));

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

function pingPong() {
  let result = [];
  for (let i = 1; i <= 20; i++) {
    if (i % 15 === 0) result.push("PingPong");
    else if (i % 3 === 0) result.push("Ping");
    else if (i % 5 === 0) result.push("Pong");
    else result.push(i);
  }
  return result;
}
console.log("Problem 10:", pingPong());
