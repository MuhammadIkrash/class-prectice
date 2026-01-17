var get = Number(prompt("Enter Your Number"))
var number = get % 2;
if (number == 0){
    console.log("this Value Is Even")
}else{
    console.log('This Value Is Odd')
}

var number = Number(prompt('Enter Number'))
var sign = number >= 0 
if(sign){
    console.log('Positive')
}else{
    console.log('Negative')
}
var number = prompt("Enter Number")

var voting = Number(prompt("Enter Your Age"))
if (voting >= 18) {
console.log("Vote Da Do")
}else{
    console.log("Age Not Able")
} 


var percentage = Number(prompt("Enter Your Marks"))
if(percentage >= 50){
console.log("Pass Ho gya")
}else{
    console.log("Fail Ho gya")
}
var ObtainNum = Number(prompt("Enter Your Obtain Marks"))
if(ObtainNum >= 80){
console.log(`A+ Grade`)
}
else if (ObtainNum >= 60){
    console.log('B Grade')
}
else if(ObtainNum >= 40){
console.log('C Grade')
}
else{
    console.log("Fail")
}
var age = Number(prompt("Enter A For Age Giving Vote"))
var IdCard = true
if (age >= 18 && IdCard){
    console.log('Vote Submit')
}else{
    console.log('Please ! Enter Id Card or Your Age')
}

var requirement = prompt('Enter Your Email')
var requirement2 = Number(prompt("Enter Your Phone Number "))
if(requirement || requirement2){
    console.log("Sign In Ho gya")
}else{
    console.log('Enter Phone Number OR Email')
}