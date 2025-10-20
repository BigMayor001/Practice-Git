// Asynchronous Operations
// Promise in Async Javascript is an object that represents a value that might be available now or never
let success = false
const handleProcess = new Promise((resolved, reject)=> {
    if (success) {
        resolved("operation was successful")
    } else{
        reject("Operation failed")
    }
})

handleProcess.then(result => console.log(result)).catch(error => console.log(error))

// Fetch API
// fetch("https://archbuild-api.vercel.app/api/peopleList")
// .then((response) => response.json())
// .then((data) => console.log(data))
// .catch((error) => console.error(error))

// const fetchData = async()=>{
//     const response = await fetch("https://archbuild-api.vercel.app/api/peopleList")
//     const collection = await response.json()
//     console.log(collection.data)

// }

// fetchData()

const fetchData = async()=>{

    try{
        const response = await fetch("https://archbuild-api.vercel.app/api/peopleList")
        const collection =await response.json()
        console.log(collection.data)  
    }catch(error){
       if(error instanceof Error){
        console.error(error.message)
        console.log(`An error occured because ${error.cause}`)
       }
    } 
}
fetchData()

