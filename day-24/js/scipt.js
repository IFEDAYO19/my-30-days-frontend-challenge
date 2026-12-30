const heading=document.querySelector("h1");
const paragraph=document.querySelector("p");
const button=document.querySelector("button");
const list=document.querySelector("ul");
const image=document.querySelector("img");
console.log("heading");
console.log("paragraph");
console.log("button");
console.log("list");
console.log("image");

heading.textContent="JavaScript is Amazing!";
heading.style.color="blue";
heading.classList.add("highlight");
heading.classList.toggle("highlight");

image.src="image/hero.jpg";

const item=document.createElement("li");
item.textContent="Learing JavaScript";
list.append(item);

const moods=["Happy Day", "Feeling Cool", "Stay Positive!"];
const color=["lightyellow", "lightblue", "lightgreen"];
let moodIndex=0;
heading.textContent=moods[moodIndex];
document.body.style.backgroundColor=color[moodIndex];