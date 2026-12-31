console.log("Day 25 JavScript is connected!")
const display=document.getElementById("display");

const addButton=document.getElementById("addButton");
const subtractButton=document.getElementById("subtractButton");
const resetButton=document.getElementById("resetButton");

let count=0;

function addOne() {
    count++;
    display.textContent=count;
}
function subtractOne() {
    count--;
    display.textContent=count;
}
function resetCount() {
    count=0;
    display.textContent=count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

const namePreviewInput=document.getElementById("namePreviewInput");
const greeting=document.getElementById("greeting");
namePreviewInput.addEventListener("input", function() {
    greeting.textContent="Hello", + namePreviewInput.value + "!";
});

const form=document.getElementById("signupForm");
const nameInput=document.getElementById("signupName");
const emailInput=document.getElementById("signupEmail");
const formMessage=document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const name=nameInput.value.trim();
    const email=emailInput.value.trim();

    if (name===""|| !email.includes("@")) {
        formMessage.textContent="Please enter a valid name and email";
        formMessage.classList.remove("success");
        formMessage.classList.add("error");
    } else {
        formMessage.textContent="Sign-up successful! Welcome", + name +".";
        formMessage.classList.remove("error");
        formMessage.classList.add("success");

        form.reset();
    }
})