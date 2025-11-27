let age = prompt("Enter Age");
function calculatfare(age) {
    if (age >= 18){
        alert(`Your Fare is #300`)
    }
    else if(age >= 12){
        alert(`Your Fare is #200`)
    }
    else{
        alert(`Your Fare is #100`)
    }
}
calculatfare(age);