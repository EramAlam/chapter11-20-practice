                      /* Chapter: 9-11*/

/*
Question: 1
let city = prompt("Please enter you'r City Name:");
if (city.toLowerCase() === "karachhi") {
    console.log("Welcome to the City of Light");
    
}
*/
/*
Questio:2
let gender = prompt("Please enter your gender (male/female):");

if (gender.toLowerCase() === "male") {
    console.log("Good Morning Sir!");
} else {
    console.log("Good Morning Ma'am!");
}
*/
/*
Question:3
let trafficLight = prompt("Please enter the color of road traffic signal:");

if (trafficLight.toLowerCase() === "red") {
    console.log("Must Stop");
} 
else if (trafficLight.toLowerCase() === "yellow") {
        console.log("Ready to move");
    }
else if (trafficLight.toLowerCase() === "green") {
        console.log("Move now");
    }
 else {
        console.log("Please try again");
    }
*/
/*
Question:4
let fuel = prompt("Please enter the current fuel in you'r car (in liters):");

if (fuel.toLowerCase() < "0.25 liters") {
    console.log("Please refill the fuel in you'r car");
} else {
    console.log("You'r good to go!");
}
*/
/*
Question: 6
var subject1 = parseInt(prompt("Enter marks obtained in Subject 1:"));
var subject2 = parseInt(prompt("Enter marks obtained in Subject 2:"));
var subject3 = parseInt(prompt("Enter marks obtained in Subject 3:"));

var totalMarks = 300; 
var obtainedMarks = subject1 + subject2 + subject3;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

// Show results
alert(
    "Total Marks: " + totalMarks +
    "\nMarks Obtained: " + obtainedMarks +
    "\nPercentage: " + percentage.toFixed(2) + "%" +
    "\nGrade: " + grade +
    "\nRemarks: " + remarks
);
*/
/*
Question:7
const secretNum = 6;
let guess = parseInt(prompt("Please enter your guessing number:"));

if (guess === secretNum) {
    alert("Bingo! Correct answer.");
} 
else if (guess === secretNum + 1 || guess === secretNum + 2 || guess === secretNum + 3) {
    alert("Close enough to the secret number");
} 
else {
    alert("Try again");
}
*/
/*
// Question: 8
let number = parseInt(prompt("Enter a number:"));

if (number % 3 === 0) {
    alert(number + " is divisible by 3");
} else {
    alert(number + " is not divisible by 3");
}
*/
/*
Question: 9
let data = parseInt(prompt("Enter a number:"));

if (data % 2 === 0) {
    alert(data + " is an Even number.");
} else {
    alert(data + " is an Odd number.");
}
*/
/*
// Question:10
let T = parseFloat(prompt("Enter the temperature:"));

if (T > 40) {
    alert("It is too hot outside.");
} else if (T > 30) {
    alert("The Weather today is Normal.");
} else if (T > 20) {
    alert("Today's Weather is cool.");
} else if (T > 10) {
    alert("OMG! Today's weather is so Cool.");
} else {
    alert("It's freezing cold!");
}
*/
/*
Question:11
let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /, %):");

let result;

if (operation === "+") {
    result = num1 + num2;
} else if (operation === "-") {
    result = num1 - num2;
} else if (operation === "*") {
    result = num1 * num2;
} else if (operation === "/") {
    if (num2 !== 0) {
        result = num1 / num2;
    } else {
        result = "Error! Division by zero.";
    }
} else if (operation === "%") {
    result = num1 % num2;
} else {
    result = "Invalid operation!";
}

alert("Result: " + result);
*/

                       /* Chapter: 12-13*/

/*
Question:1
let char = prompt("Enter a character:");

if (!isNaN(char)) {
    alert("The input is a number.");
} else {
    let ascii = char.charCodeAt(0);
    if (ascii >= 65 && ascii <= 90) {
        alert("The input is an uppercase letter.");
    } else if (ascii >= 97 && ascii <= 122) {
        alert("The input is a lowercase letter.");
    } else {
        alert("The input is neither a number nor a letter.");
    }
}
*/
/*
Question: 2
let num1 = parseInt(prompt("Enter first integer:"));
let num2 = parseInt(prompt("Enter second integer:"));

if (num1 > num2) {
    alert(num1 + " is larger.");
} else if (num2 > num1) {
    alert(num2 + " is larger.");
} else {
    alert("Both numbers are equal.");
}
*/
/*
Question:3
let number = parseFloat(prompt("Enter a number:"));

if (number > 0) {
    alert("The number is positive.");
} else if (number < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}
*/
/*
Question: 4
let letter = prompt("Enter a single letter:").toLowerCase();

if (letter.length === 1) {
    if (["a", "e", "i", "o", "u"].includes(letter)) {
        alert("True – it is a vowel.");
    } else {
        alert("False – it is not a vowel.");
    }
} else {
    alert("Please enter exactly one character.");
}
*/
/*
Question:5
const correctPassword = "mySecret123";
let enteredPassword = prompt("Enter your password:");

if (!enteredPassword) {
    alert("Please enter your password.");
} else {
    if (enteredPassword === correctPassword) {
        alert("Correct! The password you entered matches the original password.");
    } else {
        alert("Incorrect password.");
    }
}
*/
/*
Question:6
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);
*/
/*
Question:7
var time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900 for 7pm):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning");
} else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon");
} else if (time >= 1700 && time < 2100) {
    alert("Good Evening");
} else if (time >= 2100 && time <= 2359) {
    alert("Good Night");
} else {
    alert("Invalid time entered");
}
*/

                           /* Chapter: 14-16*/

/*
Question:1
var studentNamesLiteral = [];
*/
/*
Question:2
var studentNamesObject = new Array();
*/
/*
Question:3
var stringsArray = ["Ali", "Ahmed", "Sara"];
*/
/*
Question:4
var numbersArray = [10, 20, 30, 40];
*/
/*
Question:5
var booleanArray = [true, false, true];
*/
/*
Question:6
var mixedArray = ["Apple", 42, true, null];
*/
/*
Question:7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h2>Qualifications:</h2>");
for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}
*/
/*
Question:8
var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + students[i] + " is " + scores[i] + ". Percentage: " + percentage + "%<br>");
}
*/
/*
Question:9
var colors = ["Red", "Green", "Blue"];
document.write("Initial array: " + colors + "<br>");

// a. Add to beginning
var colorToAddStart = prompt("Enter a color to add to the beginning:");
colors.unshift(colorToAddStart);
document.write("After adding to beginning: " + colors + "<br>");

// b. Add to end
var colorToAddEnd = prompt("Enter a color to add to the end:");
colors.push(colorToAddEnd);
document.write("After adding to end: " + colors + "<br>");

// c. Add two more to beginning
colors.unshift("Purple", "Yellow");
document.write("After adding two more to beginning: " + colors + "<br>");

// d. Delete first color
colors.shift();
document.write("After deleting first color: " + colors + "<br>");

// e. Delete last color
colors.pop();
document.write("After deleting last color: " + colors + "<br>");

// f. Add at desired position
var index = parseInt(prompt("Enter index where you want to add a color:"));
var colorName = prompt("Enter the color name:");
colors.splice(index, 0, colorName);
document.write("After adding at index " + index + ": " + colors + "<br>");

// g. Delete colors from user-defined position
var delIndex = parseInt(prompt("Enter the index from where you want to delete color(s):"));
var delCount = parseInt(prompt("Enter how many colors you want to delete:"));
colors.splice(delIndex, delCount);
document.write("After deleting " + delCount + " color(s) from index " + delIndex + ": " + colors + "<br>");
*/
/*
Question:10
let scores = [320, 230, 480, 120];

document.write("Scores of Students : " + scores.join(",") + "<br>");

scores.sort(function(a, b) {
    return a - b;
});

document.write("Ordered Scores of Students : " + scores.join(","));
*/
/*
Question:11
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

document.write("Cities list:<br>" + cities.join(", ") + "<br><br>");

let selectedCities = cities.slice(2, 4); 

document.write("Selected cities list:<br>" + selectedCities.join(", "));
*/
/*
Question:12
var arr = ["This", "is", "my", "cat"];

var singleString = arr.join(" ");

document.write(singleString);
*/
/*
Question:13
let queue = [];

queue.push("Apple");
queue.push("Banana");
queue.push("Cherry");

console.log("Queue after adding items:", queue);

console.log("First out:", queue.shift());
console.log("Second out:", queue.shift()); 
console.log("Third out:", queue.shift()); 

console.log("Queue after removing all items:", queue);
*/


                          /*  Chapter: 17-20*/

/*
Question:1
let emptyArray = [[], [], []]; 
*/
/*
Question:2
let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
*/
/*
Question:3
for (let i = 0; i < matrix.length; i++) {
    document.write(matrix[i].join(" ") + "<br>");
}
*/
/*
Question:4
 let number = parseInt(prompt("Enter the table number:"));
let length = parseInt(prompt("Enter the length of the table:"));

document.write("<h2>Multiplication Table of " + number + "</h2>");
for (let i = 1; i <= length; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}
*/
/*
Question:5
 let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}

document.write("<br>");

for (let i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}
*/
/*
Question:6
 document.write("<b>Counting:</b> ");
for (let i = 1; i <= 15; i++) {
    document.write(i + (i < 15 ? ", " : ""));
}
document.write("<br><br>");

document.write("<b>Reverse counting:</b> ");
for (let i = 10; i >= 1; i--) {
    document.write(i + (i > 1 ? ", " : ""));
}
document.write("<br><br>");

document.write("<b>Even:</b> ");
for (let i = 0; i <= 20; i += 2) {
    document.write(i + (i < 20 ? ", " : ""));
}
document.write("<br><br>");

        // d. Odd
document.write("<b>Odd:</b> ");
for (let i = 1; i <= 19; i += 2) {
    document.write(i + (i < 19 ? ", " : ""));
}
document.write("<br><br>");

        // e. Series (k suffix)
document.write("<b>Series:</b> ");
for (let i = 2; i <= 20; i += 2) {
    document.write(i + "k" + (i < 20 ? ", " : ""));
}
*/