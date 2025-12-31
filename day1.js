//Task 1
const firstName = "Laxmi"
const lastName = "Risal"
console.log( `${firstName} ${lastName}`)


// Task2
{
    let name = "Laxmi"
}
console.log(name)


{
    const name1= "Risal"
}
console.log(name1)
// output: error->name is not defined
//Task 3
const greet =()=>{
    let name= "Laxmi"
    return "Hello,"+`${name}!`
}
let result = greet()
console.log(result)


// Task4
const multiply = (a,b)=>a*b
let res= multiply(2,3)
console.log("Multiplication: ", res)


// Task5
const person ={
    name: "Laxmi",
    age: 19,
    country: "Nepal"
}
const {name, country} = person
console.log("NAME: ", name)
console.log("COUNTRY: ", country)


// Task6
const MultipleOfTwo = [2, 4, 6, 8]
const [two, four] = MultipleOfTwo 
console.log(two)
console.log(four)


// Task7
const sayHello = (name= "Guest") =>{
    return `Hello, ${name}!!`
}
console.log(sayHello())
console.log(sayHello("Laxmi"))



// Task8
const sumOfNumbers = (...numbers)=>{
    return numbers.reduce((total,n)=>total+n, 0)
}
console.log(sumOfNumbers(2,3,6,7))


// Task9
const array1 = [1, 2, 3]
const array2 = [4, 5]
const merge = [...array1, ...array2]
console.log("Merged values: ",merge)


// Task10
const var1 = {a: 1, b: 2}
const var2 = {c: 3, d: 4}

const merged = {...var1,...var2}
const {a, b} = merged
console.log("A:",a)
console.log("B:",b)
