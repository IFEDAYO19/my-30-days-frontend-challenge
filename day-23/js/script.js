function greet(name) {
    console.log("Hello,"+name+"!");
}
greet("Samuel");
greet("Ifedayo");

function add(a,b) {
    return a+b;
}
let result=add(10,5);
console.log(result);

function calculateDicount(price,percent) {
    return price-(price*percent/100);
}
let finalPrice=calculateDicount(10000,20);
console.log(finalPrice)

function isAdult(age) {
    return age >=18
}
let age=20;
if (isAdult(age)) {
    console.log("You are an adult");
} else {
    console.log("You are not an adult");
}

const addNumbers=(a,b)=>a+b;
console.log(addNumbers(20,10));

function greetFriend(name="friend") {
    console.log("Hello,"+name+"!");   
}
greetFriend();
greetFriend("Ifedayo")

function testScope() {
    let message="Hello from inside!";
    console.log(message)
}
testScope();
console.log(message);