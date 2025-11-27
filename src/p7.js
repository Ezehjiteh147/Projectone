let color= prompt("enter trafic light color");
function traficlight(color) {
    if (color === "Red"){
        alert(`stop`)
    }
    else if( color === "Yellow"){
        alert(`Ready`)
    }
    else if(color === "Green"){
        alert(`Go`)
    }
    else{
        alert("Invalid color")
    }
    }
 traficlight(color);