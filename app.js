for (i = 0; i <=10; i++) {
    console.log(i);
}

for (i = 10; i >= 0; i--) {
    console.log(i);
}

//Print only even numbers from 1 to 20.

for(i = 1; i <= 20; i++) {
    if (i%2 == 0) {
        console.log(i);
    }
}

//Print only odd numbers from 1 to 20.

for (i = 0; i <=20; i++) {
    if (i%2 == 1) {
        console.log(i);
    }
}

//Print each fruit in the array.

let fruits = ["Apple", "Banana", "Orange", "Mango"];

for (i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Print the index and value.

let colors = ["Red", "Blue", "Green"];

for (i = 0; i < colors.length; i++) {
    console.log(i, colors[i]);
}

//calculate sum of all numbers

const numbers = [5, 8, 2, 9, 1];

let total = 0;

for (i = 0; i < numbers.length; i++) {
    total = numbers[i] + total;
}

console.log(total);

// Find the largest number.

const numbers = [4, 17, 2, 30, 11];

let largestNumber = 0;

for (i = 0; i < numbers.length; i++) {
    if (numbers[i] > largestNumber) {
        largestNumber = numbers[i];
    }
}

console.log(largestNumber);

//9. Find the smallest number.

const numbers = [4, 17, 2, 30, 11];

let smallestNumber = numbers[0];

for (i = 0; i < numbers.length; i++) {
  if (numbers[i] <= smallestNumber) {
    smallestNumber = numbers[i];
  }
}
console.log(smallestNumber);

//Count how many numbers are even.

const numbers = [4, 7, 10, 5, 8, 11];

let evenNumbers = 0;

for (i = 0; i < numbers.length; i++) {
    if(numbers[i] % 2 == 0) {
        evenNumbers++
    }
}

console.log(evenNumbers);

//Count how many words have more than 5 letters

const words = ["apple", "banana", "grape", "watermelon", "kiwi"];

let fiveLetterWords = 0;

for (i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    fiveLetterWords++;
  }
}

console.log(fiveLetterWords);

// Print every character of a string.

const word = "JavaScript";

for (let i = 0; i < word.length; i++) {
    console.log(word[i]);
}

//Count vowels.

const word = "programming";

let vowels = 0;

for (let i = 0; i < word.length; i++) {
  if (
    word[i] == "a" ||
    word[i] == "e" ||
    word[i] == "i" ||
    word[i] == "o" ||
    word[i] == "u"
  ) {
    vowels++;
  }
}

console.log(vowels);

//Reverse a string using a for loop.

const word = "hello";

let reverseString = "";

for (i = word.length - 1; i >= 0; i--) {
  reverseString = reverseString + word[i];
}

console.log(reverseString);

//Print the multiplication table of 7.

for (let i = 1; i <= 10; i++) {
    console.log(7 * i);
}

//Count how many names start with "A".

const names = ["Alice", "Bob", "Andrew", "Charlie", "Alex"];

let nameCount = 0;

for (i = 0; i < names.length; i++) {
  if (names[i][0] === "A") {
    nameCount++;
  }
}

console.log(nameCount);

//Print every second element. 

const numbers = [10,20,30,40,50,60,70];

for (i = 0; i < numbers.length; i++) {
    if (i%2 == 0) {
        console.log(numbers[i]);
    }
}

//Count positive, negative, and zero values.

const numbers = [5, -2, 0, 10, -8, 7, 0];

let positiveValue = 0;
let negativeValue = 0;
let zeroValue = 0;

for (i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
        positiveValue++;
    } else if (numbers[i] < 0) {
        negativeValue++;
    } else {
        zeroValue++;
    }
}

console.log(positiveValue, negativeValue, zeroValue);


// Find the total number of characters in all words.

const words = [
  "cat",
  "apple",
  "banana"
];

let totalCharacters = 0;

for (i = 0; i < words.length; i++) {
    totalCharacters = totalCharacters + words[i].length;
}

console.log(totalCharacters);

//Print each element with index

const fruits = ["Apple", "Banana", "Orange"];

fruits.forEach((element, index) => {
    console.log("Fruit at index " + index + " " + element);
})

//Print each number multiplied by 2.

const numbers = [2, 5, 8];

numbers.forEach((number) => {
    console.log(number*2);
})

