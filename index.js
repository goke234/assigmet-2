function fahreheit(fahreheit) {
    let result = (fahreheit - 32) * 5/9;
    console.log(result)
}
 fahreheit(54)


function celsius(celsius){
    let results = (celsius * 9/5) + 32 ;
    console.log(results)
}
celsius(24)

//ass2
function checkEntry(age, isVIP) {
    if(isVIP === true){
        return "Access Granted: Welcome VIP";
    }
    
    if(age < 21) {
        return "Access Denied: Too young"
    }
    return "Access Granted: Enjoy the night";
}

console.log(checkEntry(29,true))
console.log(checkEntry(19,false))
console.log(checkEntry(40,false))