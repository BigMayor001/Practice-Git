// Selecting Element throug DOM
const myHeading = document.querySelector('#title')
const paragraph = document.querySelector('#paragraph')
const container = document.querySelector('#container')
const image = document.querySelector('#myImage')
const link = document.createElement('á')
// modify the content of the heading
myHeading.textContent = "Hello World.!!"
paragraph.textContent = "Welcome to my DOM Manipulation Practice class"

container.innerHTML = `<ul>
<li>Item 1</li>
<li>Item 2</li>
<li>Item 3</li>
<li>Item 4</li>
<li>Item 5</li>
</ul>`

container.style.backgroundColor ="pink"
container.style.color ="yellow"

image.setAttribute('src',"https://static1.gensler.com/uploads/image/91162/people-nadja-borras-1024x576_1713212328.jpg")

// Creating Element
const myLink = document.createElement('a')
myLink.setAttribute('href','https://note-pad-jade.vercel.app/')
myLink.textContent = "Go to Note Pad App"
myLink.style.display = "block"
myLink.style.marginTop = "20px"
document.body.appendChild(myLink)

// Removing Element
myHeading.remove()
paragraph.remove()

// Event Handling
const clickButton = document.querySelector('#myButton')
clickButton.addEventListener('click', () => {
    alert('Button was clicked!')
})
// Form Submission
const myForm = document.querySelector('#myForm')
myForm.addEventListener('submit',(event) => {
    const nameInput = document.querySelector('#name').value
    event.preventDefault()
    if(nameInput !== "Glossy") {
        alert(`You are not authorized, ${nameInput}`)
    }else{
        alert(`Welcome, ${nameInput}`)
    }
})

const prompt = document.getElementById('prompt')
prompt.addEventListener('keypress',(event) => {
  console.log(`You pressed the ${event.key} key`)  
})


