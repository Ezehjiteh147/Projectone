let score= prompt("enter your score");
function checkgrade(score);{
    if(score >= 70 && <=100);{
        alert(`you get an A`)
    }
}else if(score >=60); {
    alert(`you got a B`)
}else if(score >= 50) {
    alert(`you got a C`)
}else if(score >= 45 && <= 49){
    alert(`you got D`)
} else{
    alert(`you got F`)
}
checkgrade(grade);