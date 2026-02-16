//conditional statement - if, if else, if else if

// let age = 25;

// if (age < 18)
//     {
// console.log("you are a minor");
// }
//     else { 
//         console.log("you are an adult")
//     }
    
// multiple statements

// let score = 20;

// if ( score >= 90) {
//     console.log( "Grade A");
// } else if( score >= 70) {
//     console.log("Grade B");
// } else if( score >= 50) {
//     console.log("Grade C");
// } else {
//     console.log("Grade F");
// }

//nested if statement

let age = 10;
let country = "Nigeria";

if(age >= 18){
    if(country === "Nigeria") {
        console.log("You are eligible to vote");
    } else { console.log("You must register in your country to vote"); }
}
else {console.log("You are too young to vote");} 