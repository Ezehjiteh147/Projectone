let username= prompt("enter your user name");
let password= prompt(`enter your passward`);
function login() {
    if (username==="admin" && password === "1234"){
        alert("login successful")
    }else{
        alert(`wrong password`)
    }
}
Login();