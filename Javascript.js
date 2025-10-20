

// const names = "Mayowa Dada"

// const resident = "Lagos"

// const number = "08039468768"

// const occupation = "Full-Stack Engineer"

// console.info(`My name is ${names}\nI live at ${resident}\nMy number is ${number}\nI am a ${occupation}`)

//  let truth= "True"

//       let lies="False"

//       console.log(typeof truth)

//        let animal= null;

//       console.log(animal)

//        let digit = BigInt(500324679876)

//       console.log(digit)

// function greet(){

//     return console.log("Hello World")
// }

// greet()

 


//  const person = {
//       name:"Lanre",
//       age: 40
// }

// console.table(person)

const myArray=["Ziva", 5000, "true", "false"]
let item = myArray[2]
console.log(item)

const items = {

      name: "Ëlectricity",
      price:200000
}
// console.log(items.price)

// // Addition
// const a=5

// const b=6

// // let summed =a+b

// console.log(summed)
// // Subtracon
// const a=4

// const b=6

// letsummed=a-b

// console.log(summed)
// // Multiplication
// const a=3

// const b=7

// letsummed=a*b

// console.log(summed)
// // Percentage
// consta=10

// constb=2

// letsummed=a%b

// console.log(summed)

// let inc=4

// console.log(inc)

// // Division
// const a=3

// constb=7

// consta=3

// constb=7

// letsummed=a/b

// console.log(summed)
// // Increment

// const a=10

// const b=2

// let summed = a - b

// console.log(summed)


const random= Math.floor(Math.random()*10) + 1

console.log(random)

const all= 10
const perpage= 3

const pagination= 10/3

console.log(Math.ceil(pagination))

const float= 3.5
console.log(Math.round(float))

function addnumbers(a,b) {
      return a+b;
}

const result= addnumbers(110,6000)

      console.log(result)

// Function Declaration
 function greetMe(name)  {
      console.log(`Good Afternoon, ${name}`) 
}
greetMe("Mayor")

// Function Expression


// IIFE

(function () {
      console.log(`IIFE`)
}())

// Arrow Function

const fetch= (name,email)=>
{
      console.log(`My name is ${name} and my e-mail id is ${email}`)
}

fetch("Glossy","Maryorwasunmonu@gmail.com")

// Generator Function

function* countUp() {
      yield 1;
      yield 2;
      yield 3;
}

const gen= countUp()

console.log(gen.next().value)

// Asynchronous Function

// Constructor Function

function Student(name, age) {
      this.name= name;
      this.age= age;

}
const Sanni= new Student("Sanni",60)
console.log(Sanni.name)

// String Methods

let naming= "Babylon"
let statusCode= " is lost"
const joined= naming.concat(statusCode)

console.log(naming.length)
console.log(naming.toUpperCase())
console.log(naming.charAt(0))
console.log(naming.includes("z"))
console.group(joined)

// Number Methods

const sum1= 300.5034
