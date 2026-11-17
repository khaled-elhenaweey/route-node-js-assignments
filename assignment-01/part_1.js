//  Part 1: Coding Questions:

// 1- Convert the string "123" to a number and add 7.
let convertedToNum = Number("123") + 7;
console.log("Task-01:", convertedToNum);

// 2- Check if the given variable is falsy and return "Invalid" if it is.
function checkingFalsy(val) {
  if (
    val === 0 ||
    val === "" ||
    val === false ||
    val === null ||
    val === undefined
  ) {
    return "Invalid";
  } else {
    return "Valid";
  }
}
console.log("Task-02:", checkingFalsy(0));

// 3- Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
let loopingArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let oddArr = [];
for (let i = 0; i < loopingArr.length; i++) {
  if (i % 2 === 0) {
    oddArr.push(loopingArr[i]);
  } else {
    continue;
  }
}
console.log("Task-03:", oddArr);

// 4- Create an array of numbers and return only the even numbers using filter method.
let filterArr = [1, 2, 3, 4, 5];
let filteredArr = filterArr.filter((num) => {
  return num % 2 === 0;
});
console.log("Task-04:", filteredArr);

// 5- Use the spread operator to merge two arrays, then return the merged array.
let mergeArr1 = [1, 2, 3];
let mergeArr2 = [4, 5, 6];
let mergedResult = [...mergeArr1, ...mergeArr2];
console.log("Task-05:", mergedResult);

// 6- Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday).
switch (2) {
  case 1:
    console.log("Task-06:", "Sunday");
    break;
  case 2:
    console.log("Task-06:", "Monday");
    break;
  case 3:
    console.log("Task-06:", "Tuesday");
    break;
  case 4:
    console.log("Task-06:", "Wednesday");
    break;
  case 5:
    console.log("Task-06:", "Thursday");
    break;
  case 6:
    console.log("Task-06:", "Friday");
    break;
  case 7:
    console.log("Task-06:", "Saturday");
    break;

  default:
    break;
}

// 7- Create an array of strings and return their lengths using map method.
let stringArr = ["a", "ab", "abc"];
let stringLength = stringArr.map((item) => {
  return item.length;
});
console.log("Task-07:", stringLength);

// 8-  Write a function that checks if a number is divisible by 3 and 5.
function divideCheck(num) {
  if (num % 5 === 0 && num % 3 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}
console.log("Task-08:", divideCheck(15));

// 9- Write a function using arrow syntax to return the square of a number.
let squareNum = (num) => {
  return Math.pow(num, 2);
};
console.log("Task-09:", squareNum(5));

// 10- Write a function that destructure an object to extract values and returns a formatted string.
const person = { name: "John", age: 25 };
function destructureObj(obj) {
  const { name, age } = obj;
  return `${name} is ${age} years old`;
}
console.log("Task-10:", destructureObj(person));

// 11- Write a function that accepts multiple parameters (two or more) and returns their sum.
function sum(...num) {
  return [...num].reduce((acc, curr) => acc + curr, 0);
}
console.log("Task-11:", sum(1, 2, 3, 4, 5));

// 12-  Write a function that returns a promise which resolves after 3 seconds with a 'Success' message
function givePromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
console.log(
  "Task-12:",
  givePromise().then((msg) => msg),
);

// 13- Write a function to find the largest number in an array.
function maxNumber(numberArr) {
  return Math.max(...numberArr);
}
console.log("Task-13:", maxNumber([1, 3, 7, 2, 4]));

// 14- Write a function that takes an object and returns an array containing only its keys.
function objKeys(obj) {
  return Object.keys(obj);
}
console.log("Task-14:", objKeys({ name: "John", age: 30 }));

// 15- Write a function that splits a string into an array of words based on spaces.
function splitString(str) {
  return str.split(" ");
}
console.log("Task-15:", splitString("The quick brown fox"));
