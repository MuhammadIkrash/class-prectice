// var get = Number(prompt("Enter Your Number"))
// var number = get % 2;
// if (number == 0){
//     console.log("this Value Is Even")
// }else{
//     console.log('This Value Is Odd')
// }

// var number = Number(prompt('Enter Number'))
// var sign = number >= 0 
// if(sign){
//     console.log('Positive')
// }else{
//     console.log('Negative')
// }
// var number = prompt("Enter Number")

// var voting = Number(prompt("Enter Your Age"))
// if (voting >= 18) {
// console.log("Vote Da Do")
// }else{
//     console.log("Age Not Able")
// } 


// var percentage = Number(prompt("Enter Your Marks"))
// if(percentage >= 50){
// console.log("Pass Ho gya")
// }else{
//     console.log("Fail Ho gya")
// }
// var ObtainNum = Number(prompt("Enter Your Obtain Marks"))
// if(ObtainNum >= 80){
// console.log(`A+ Grade`)
// }
// else if (ObtainNum >= 60){
//     console.log('B Grade')
// }
// else if(ObtainNum >= 40){
// console.log('C Grade')
// }
// else{
//     console.log("Fail")
// }
// var age = Number(prompt("Enter A For Age Giving Vote"))
// var IdCard = true
// if (age >= 18 && IdCard){
//     console.log('Vote Submit')
// }else{
//     console.log('Please ! Enter Id Card or Your Age')
// }

// var requirement = prompt('Enter Your Email')
// var requirement2 = Number(prompt("Enter Your Phone Number "))
// if(requirement || requirement2){
//     console.log("Sign In Ho gya")
// }else{
//     console.log('Enter Phone Number OR Email')
// }
//  var user =  [1 , 2, 4,5, 3 ]
// user.splice(1,3 , 'hi')
// //  user.push("hi")
// // user.unshift('me')
// // var edited = user.slice(1,2)
// //  console.log(edited)
//  console.log(user)

var studentNamesLiteral = [];


var studentNamesObject = new Array();


var fruits = ["Apple", "Banana", "Mango", "Orange"];


var numbers = [10, 20, 30, 40, 50];


var booleanValues = [true, false, true, false];


var mixedArray = ["Ali", 18, true, 85.5];


var qualifications = ["SSC", "HSC","BCS","BS","BCM","MS", "M. Phil.", "PhD"
];

document.writeln("<h2>Qualifications:</h2>");

for (var i = 0; i < qualifications.length; i++) {
  document.writeln((i + 1) + ") " + qualifications[i] + "<br>");
}



var ch = prompt("Enter a character:");
var ascii = ch.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
  document.write("Input is a Number");
} else if (ascii >= 65 && ascii <= 90) {
  document.write("Input is an Uppercase Letter");
} else if (ascii >= 97 && ascii <= 122) {
  document.write("Input is a Lowercase Letter");
} else {
  document.write("Invalid input");
}



var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");

if (num1 > num2) {
  document.write("Larger number is: " + num1);
} else if (num2 > num1) {
  document.write("Larger number is: " + num2);
} else {
  document.write("Both numbers are equal");
}



var number = +prompt("Enter a number:");

if (number > 0) {
  document.write("Number is Positive");
} else if (number < 0) {
  document.write("Number is Negative");
} else {
  document.write("Number is Zero");
}


var char = prompt("Enter a single character:");
char = char.toLowerCase();

if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
  document.write("True (It is a vowel)");
} else {
  document.write("False (It is not a vowel)");
}



var correctPassword = "javascript123";
var userPassword = prompt("Enter your password:");

if (!userPassword) {
  document.write("Please enter your password");
} else if (userPassword === correctPassword) {
  document.write("Correct! The password you entered matches the original password");
} else {
  document.write("Incorrect password");
}


var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

document.write(greeting);


var time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
  document.write("Good Morning");
} else if (time >= 1200 && time < 1700) {
  document.write("Good Afternoon");
} else if (time >= 1700 && time < 2100) {
  document.write("Good Evening");
} else if (time >= 2100 && time <= 2359) {
  document.write("Good Night");
} else {
  document.write("Invalid time");
}