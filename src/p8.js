let score = prompt("enter your score");
function checkResult(score){
    if(score >100){
        alert(`Invalid`);
    }
else if(score >= 80 && score <= 100) {
    alert(`Excellent`);
}else if(score >= 60 && score <= 79) {
    alert(`Good`);
}else if(score >= 40 && <= 59){
    alert(`Pass`);
}
 else if( score >= 0 && score <=39);

else{
    alert(`Fail`)
}
else{
    alert(`Invalid!`)
}
}
checkresult(score);