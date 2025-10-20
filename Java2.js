// // switch(day) {
// //     case "Sunday":
// //         console.log("I go to Church.")
// //         break;
// //         case "Monday":
// //         console.log("I go to Tech Class.")
// //         break;
// //         default:
// //             console.log("Watch Movies")
// //             break;

// // }


// // const currentDayIndex = new Date().getDay()
// // let dayMessage;

// // switch (currentDayIndex){
// //    case 0:
// //     dayMessage = "Today ia Sunday, Church day"
// //     break;
// //     case 1:
// //         dayMessage ="Today is Monday, busy/class day ahead"
// //         break;
// //     case 2:
// //         dayMessage ="Today is Tuesday, rest day"
// //           break;
// //     case 3:
// //         dayMessage ="Today is Wednesday, busy/class day ahead"
// //           break;
// //     default:
// //         dayMessage ="Other days in the week"         
// // }
// // console.log(dayMessage)

// // // Loop
// // // ForLoop
// // for (let i =1; i <= 10; i++){
// //     console.log(i)
// // }

// // const students =["Emma","Äna","Sofia","Halima"]


// // for (let i = 0; i < students.length; i++){
// //     console.log(`${i +1}: ${students[i]}`)
// // }

// // // For In loop
// // const person = {
// //     name: "Emma",
// //     age: 16,
// //     grade: "A",
// //     department: "Science"
// // }

// // for (let key in person) {
// //    console.info(`${key}: ${person[key]}`) 
// // }

// // // While Loop

// // let num = 1

// // while (num <= 1000) {
// //     console.log(num)
// //     num *= 2
// // }

// // // Do While Loop
// // let number = 0

// // do{
// //     console.log(`Number is ${number}`)
// //     number += 5
// // }while (number <= 100);

// // // For Of
// // const colors = ["red", "blue", "green", "yellow"]

// // for (let color of colors) {
// //     console.log(color)
// // }

// // Synchronous Operation in JavaScript
// console.log("Start")
// console.log("Running.....")
// console.log("End")

// // Asynchronous Operation in JavaScript
// console.log("Start")
// console.log("Running.....")
// setTimeout(() =>{
//     console.log("This will take 5s")
// }, 5000)
// setInterval(() => {
//     console.log("I run every 2 seconds")
// }, 2000)
// console.log("end")

    //    Assignment
// create an arrays of numbers 1-20
const numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]

// print out all the odd numbers
const oddnumbers = numbers.filter(number => number % 2 === 1);

console.log(oddnumbers);

// print out all the even numbers

const evennumbers = numbers.filter(number => number % 2 === 0);

console.log(evennumbers);

// Add all number together to give a single value
const sum = numbers.reduce((acc,currentValue) => acc+currentValue, 0);

console.log(sum);

// Multiply each numbers by 10 and print the values
for (let i = 0; i < numbers.length; i++){
    numbers[i] *= 10
}


console.log(numbers);

// conditional statements
let a = 50;

if(a > 10) {
    console.log("a is greater than 10");
} else {
    console.log("a is less than or equal to 10");
}

// create multiple conditions on what you do everyday of the week
let day = new Date().getDay();

switch (day) {
  case 0:
    console.log("Today is Sunday: I go to Church, come back cook,eat,relax and watch movies");
    break;
  case 1:
    console.log("Today is Monday: I Go to Tech class and plan my week");
    break;
  case 2:
    console.log("Today is Tuesday: I attend meetings and respond to some emails");
    break;
  case 3:
    console.log("Today is Wednesday: I Go to Tech class and meal prep for the rest of the week");
    break;
  case 4:
    console.log("Today is Thursday: I practice and also work on assignment/project from my Tech class");
    break;
  case 5:
    console.log("I round up with class project,plan movie night with my husband");
    break;
  case 6:
    console.log("I workout in the morning and hangout later");
}

// create a condition based on the value of a variable
let grade = 85;

if (grade >= 90) {
  console.log("A grade: Excellent");
} else if (grade >= 80) {
  console.log("B grade: Good");
} else if (grade >= 70) {
  console.log("C grade: Fair");
} else if (grade >= 60) {
  console.log("D grade: Pass");
} else {
  console.log("F grade: Fail");
}