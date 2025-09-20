// Funciones avanzadas

// Ciudadanos de primera clase

const greet = function (name) {
    console.log(`Hola ${name}`)
}

greet("Alvaro")

function processgreet(greetFunction, name) {
    greetFunction(name)
}

processgreet(greet, "Alvariño")

function returnGreeting() {
    return greet
}

const greet2 = returnGreeting()
console.log(returnGreeting(greet, "Aluaro"))

greet2("Aluaro")

// Arrow functions avanzadas

 // Con retorno implícito

 const mult = (a, b) => a * b
 console.log(mult(2,5))

 // - this léxico
const handler = {
    name : "Alvaro handler",
    greeting: function() {
        console.log(`Hola ${this.name}`)
    },
    arrowGreeting: () => {
        console.log(`Hola ${this.name}`)
    }
}

handler.greeting()
handler.arrowGreeting(); //Este punto y coma lo hemos puesto para que se puedan ejecutar las IIFEs

// IIFE (Immediatly Invoqued Function Expression)
// Funciones que se ejecutan en el momento en el que se definen. Necesitan su propio contexto


// - IIFE clásico
(function() {
    console.log("Esto es un IIFE clásico")
})();
(() => {
    console.log("Esto es un IIFE con arrow function")
})();

// Parámetros REST (...). CUando no sabemos qué parámetros va a recibir nuestra función

function sum(...numbers) {
    let result = 0
    for(let number of numbers) {
        result += number
    }
    return result
    // console.log(numbers) // Muestra por pantalla un array con los parámetros recibidos
}
console.log(sum([1, 2, 3, 4, 5], 1, 2))
console.log(sum(1, 2, 3, 4))

// Operador Spread (...)
const numbers = [1, 2, 3]
function sum2(a, b,c) {
    return a + b + c
}
console.log(sum2(1, 2)) //Esto no tira error por entregar menos argumentos de los que pide la función
console.log(sum2(...numbers)) // Ha desempaquetado/expandido el array

// Closures

function createCounter() {
    let counter = 0
    return function executeCounter() {
        counter++
        console.log(`Contador: ${counter}`)
    }
}

const counter = createCounter() // El valor de la variable lo mantiene al estar instanciado
counter()
counter()
createCounter()

// Recursividad. Función que se llama a sí misma

function factorial (n) {
    if(n == 1){
        return 1
    }
    return n * factorial(n - 1)
}

console.log(factorial(2))

// Funciones parciales

function partialSum(a) {
    return function(b, c) {
        return sum(a, b, c)
    }
}

const sumWith = partialSum(4)
console.log(sumWith(2, 3))
console.log(sumWith(2, 1))

// Currying

function currySum(a) {
    return function(b) {
        return function(c){
            return sum(a, b, c)
        }
    }
}

const sumAB = currySum(1)
console.log(sumAB(1)(2))

// Callbacks

function processData(data, callback) {
    const result = sum(...data)
    callback(result)
}

function processResult(result) {
    console.log(result)
}
function processResult2(result) {
    console.log(`Mi resultado es ${result}`)
}

processData([1, 2, 3], processResult)
processData([1, 2, 3], processResult2)
processData([4, 5, 6], (result) => {
    console.log(`Mi resultado en la arrow function es: ${result}`)
})