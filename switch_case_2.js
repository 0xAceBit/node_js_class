let result;
let operator = "%";
let num1 = ( 10);
let num2 = ( 5);

switch(operator){

case `+`:
    result = num1 + num2; {
    console.log(`${num1}+${num2}=${result}`)
    break
    }

case `-`:
    result = num1 - num2; {
    console.log(`${num1}-${num2}=${result}`)
    break
    }

case `*`:
    result = num1 * num2; {
    console.log(`${num1}*${num2}=${result}`)
    break
    }

default:
    result = num1 % num2; {
    console.log("Invalid Operation")
    break
    }

}