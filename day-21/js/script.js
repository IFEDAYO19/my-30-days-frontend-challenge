// Arithemetic Operators

let a=10;
let b=5;

console.log(a+b); //Addition
console.log(a-b); //Subtraction
console.log(a*b); //Multiplication
console.log(a/b); //Division
console.log(a%b); //Remainder
console.log(a**b); //Exponent

let arithemeticscore=10;

arithemeticscore +=5;
console.log(arithemeticscore);

arithemeticscore++;
console.log(arithemeticscore);

// Comaprison Operators

console.log(10>5);
console.log(10<5);
console.log(10>=5);
console.log(10<=5);
console.log(10===5);
console.log(10!==5);

console.log(7==="7");
console.log(7!=="7");

// Voting Checker

let age=Number(prompt("Enter your age"));
if (age>=18) {
    console.log("You are eligibleto vote.");
} else {
    console.log("You are not eligible to vote.");
}

// Grade Program

let score= Number(prompt("Enter your score:"));

if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else if (score >= 45) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}

// Login Checker

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === "admin" && password === "1234") {
    console.log("Login successful!");
} else {
    console.log("Incorrect username or password.");
}    

// Weekend Checker

let day = prompt("Enter a day:");

if (day === "Saturday" || day === "Sunday") {
    console.log("It's the weekend!");
} else {
    console.log("It's a weekday.");
}

// NOT Operator

let isRaining = true;

console.log(!isRaining);