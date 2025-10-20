// let digit = 6
// digit = 7
// console.log(digit)

// const name = "John"

// console.log(name)

const names = "Lanre Abdul"

const job = "Web/mobile developer"

console.info(`Hello, my name is ${names}. \n I am a ${job}`)

let school;

console.log(school)

let animal = null;

console.log(animal)

let number = BigInt(9007199254740991)

let sum = 30

let truth = true

let lies = false

console.log(typeof truth)



const person = {
    name: "iuhjiirtionibtrh",
    age: 40,
}

console.table(person)

// IIFE (Immediately Invoked Function Expression)

//Asynchronous function

//Definition
function greet() {
    return console.log("Hello world")
}

//reference - Invoke your function
greet()

//Array
const myArray = ["John", 3000, true, false]

console.log(myArray[2])

const items = {
    name: "Electronics",
    price: 200000
}

console.log(items.price)

//JS operators
const a = 2

const b = 2

let summed = a % b

console.log(summed)

let inc = 4

console.log(++inc)

let string1 = "chair"

let string2 = "Chair"

const check = string1 !== string2

console.log(check)

// const num1 = 34

// const num2 = 44

// const checkNumber = num1 >= num2

// console.log(checkNumber)

//JS Math Operators

// const random = Math.random()
// const floored = Math.floor(random)


const random = Math.floor(Math.random() * 10) + 1

console.log(random)

const all = 10
const perpage = 3

const pagination = 10 / 3

console.log(Math.ceil(pagination))

const float = 3.5
console.log(Math.round(float))


function addNumbers(a, b) {
    return a + b;
}

const result = addNumbers(110, 6000)

console.log(result)

function greetMe(name) {
    console.log(`Good afternoon, ${name}`)
}

greetMe("Amad")

const myFunction = function() {
    console.log("This is function expression")
}


//IIFE

(function () {
    console.log('IIFE')
}())

const fetch = (name, email) => {
    console.log(`My name is ${name} and my e-mail id is ${email}`)
}

fetch("Lanre", "uhijoioerjirj@gmail.com")

//

function* countUp() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = countUp()

console.log(gen.next().value)
console.log(gen.next().value)
console.log(gen.next().value)
console.log(gen.next().value)

// Ternary Operator
let age = 25;
let status =age >= 18 ? "Adult" : "Minor";

console.log(status);

//Async Function - Is used to handle asynchronous operations using the keywords (async/await)

//constructor functions

function Student(name, age) {
    this.name = name;
    this.age = age;
}

const Sanni = new Student("Sanni", 60)

console.log(Sanni.name)

//String methods

let naming = "Babylon"
let statusCode = " is lost"
const joined = naming.concat(statusCode)
console.log(naming.length)
console.log(naming.toLowerCase())
console.log(naming.charAt(0))
console.log(naming.includes("z"))
console.log(joined)



//Number methods

const sum1 = 300.5034
// const converted = sum1.toString()

// console.log(typeof converted)
console.log(sum1.toFixed(2))
console.log(parseInt(sum1))

//Mutating Array methods

const arraySection = ["Lanre", false, 230, null]
const numbers = [1, 2,3, 4,5,6,7,8,9,10]

// arraySection.push("Web-dev-class", 3000000)
// arraySection.pop()
// arraySection.unshift("Beginning")
// arraySection.shift()

arraySection.splice(0, 1)
arraySection.reverse()
console.log(arraySection)

numbers.sort((a, b) => {
    return a - b
})

console.log(numbers)

//non-mutating

const results = arraySection.concat(numbers)

console.log(results)

// Date in JavaScript

const year= new Date().getFullYear()

console.log(year)

const date= new Date().toLocaleDateString()

console.log(date)

const day= new Date().getday

console.log(day)

const month= new Date().getMonth

console.log(month)

// Non-Mutating

console.log(arraySection)
console.log(arraySection.join(","))

const me= {
    name: "Sanni",
    age: 50,
    jobs: ["Maintenance","Radionic","Electtrician"],
    Hobbies: ["Football","Games","Eating and Reading"],

}

console.log(`My name is ${me.name},I am ${me.age}years old. I am involved in ${me.jobs.join(",")},My hobbies are ${me.Hobbies.join(",")}`)

// Splice and Slice

const item= [`Laptop`,`Mouse`, , , ,`Keyboard`,`Motherboard`,`Screen`, ]
console.log(item.slice(0,3))
console.log(item)
console.log(item.includes("mouse"))

// Iteration Array Methods
// item.forEach((item,index) => (
//     console.log(`${index +1}. ${item}`)

// ))

// .Map

item.map((item,index) => (
    console.log(`${index +1}. ${item}`)

))

// .Filter

const filtered= numbers.filter((num,index) => (
    num > 5

))

console.log(filtered)

// .Reduce

const reduced= numbers.reduce((acc,val) => (
    acc+val

))

console.log(reduced)

// .Find

const found= numbers.find((num,index) =>(
    num < 3
))

console.log(found)

// Logical Statement
// IF/ELSE and Switch Statement

let weather='Earthquake'

// IF/ELSE
// if(weather=== 'sunny'){
//     alert("I will attend physical class.")
// }else if(weather === 'rainy') {
//     alert("I will attend online class")
// }else{
// alert("I can't kill myself")
// }

// SWITCH STATEMENT

switch(day) {
    case "Sunday":
        console.log("I go to Church.")
        break;
        case "Monday":
        console.log("I go to Tech Class.")
        break;
        default:
            console.log("Watch Movies")
            break;
}