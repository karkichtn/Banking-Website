// EMI Calculator Function
function calculateEMI() {

    let p = document.getElementById("amount").value;
    let r = document.getElementById("rate").value / 12 / 100;
    let n = document.getElementById("time").value * 12;

    if(p === "" || r === "" || n === "") {
        document.getElementById("result").innerHTML = "Please fill all fields";
        return;
    }

    let emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    document.getElementById("result").innerHTML = 
        "Monthly EMI: ₹ " + emi.toFixed(2);
}


// Contact Form Submission
function submitForm() {
    alert("Thank you! We will contact you soon.");
}