let hobbies=["Football", "Reading", "Music", "Gaming", "Coding"];
console.log(hobbies[0]);
console.log(hobbies.length);

//Add a new hobby
hobbies.push("Swimming");
console.log(hobbies);

//Remove last hobby
hobbies.pop();
console.log(hobbies);

//Change an item
hobbies[1]="Dancing";
console.log(hobbies);

for(let i=1; i<=10; i++) {
    console.log(i);
}

let number=7
for(let i=1; i<=12; i++) {
    console.log(number+"*"+i+"="+(number*i));
}

for (let hobby of hobbies) {
    console.log(hobby)
}

let count=5;
while (count>=1) {
    console.log(count);
    count--;
}
console.log("Go");

let numbers=[10,20,30,40,50];
let total=0;
for (let num of numbers) {
    total +=num;
}
console.log("Total", total)