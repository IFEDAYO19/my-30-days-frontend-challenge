// Select the form
const billForm = document.querySelector("#bill-form");

// Select the input fields
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const peopleInput = document.querySelector("#people");

// Select the button and result elements
const errorMessage = document.querySelector("#error-message");
const tipResult = document.querySelector("#tip-result");
const totalResult = document.querySelector("#total-result");
const shareResult = document.querySelector("#share-result");
const results = document.querySelector("#results");

// Calculate the tip amount
function calculateTip(bill, percentage) {
    return bill * (percentage / 100);
}

// Calculate the total bill
function calculateTotal(bill, tip) {
    return bill + tip;
}

// Calculate each person's share
function calculateShare(total, people) {
    return total/people;
}
function validateInputs(bill, tip, people) {
    
if (bill==="" || tip==="" || peopleInput.value==="") {
    return "Please fill in all fields correctly.";
}

if (Number(bill) <= 0) {
    return "Bill amount must be greater than zero.";
}

if (Number(tip) < 0) {
    return "Tip percentage cannot be negative.";
}

if ( !Number.isInteger(people) || people<=0) {
    return "Enter a valid number of people.";
}

return "";
}

// Listen for form submission

billForm.addEventListener("submit", function(event) {

event.preventDefault();

const bill = billInput.value;
const tip = tipInput.value;
const people = Number(peopleInput.value);
const error = validateInputs(bill, tip, people);

if (error !== "") {
    errorMessage.textContent = error;
    results.classList.add("hidden");
    return;
}

const billAmount = Number(bill);
const tipPercentage = Number(tip);

const tipAmount = calculateTip(billAmount, tipPercentage);
const totalAmount = calculateTotal(billAmount, tipAmount);
const shareAmount = calculateShare(totalAmount, people);

errorMessage.textContent = "";

tipResult.textContent = `Tip: $${tipAmount.toFixed(2)}`;
totalResult.textContent = `Total: $${totalAmount.toFixed(2)}`;
shareResult.textContent = `Each Person Pays: $${shareAmount.toFixed(2)}`;

results.classList.remove("active");
});



const tipinput=document.querySelector("#tip");
const tipButtons = document.querySelectorAll(".tip-btn");

tipButtons.forEach(button => {
button.addEventListener("click", function() {

    const selectedTip= this.dataset.tip;
tipInput.value = selectedTip;

    tipButtons.forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
});
});