// 1. Crea una función que retorne otra función


const greeter = function greet(name) {
    console.log(`Holi ${name}`)
}

function retornator(name) {
    return greeter(name)
}

retornator("Alvaro")

// 2. Implemente a curryfied function que multiplique 3 números

function first(a) {
    return function second(b) {
        return function third (c) {
            return a * b * c
        }
    }
}

const curryFunc = first
console.log(curryFunc)
console.log(curryFunc(2)(2)(2))

// 3. Desarrolla una función recursiva que calcula la potencia de un número elevado a un exponente

function exp(n, expo) {
    if(expo == 0) {
        return 1
    } else {
    return n * exp(n, (expo - 1))
    }
}


console.log(exp(2, 3))

// 4.Crea una función createCounter() que reciba un valor inicial y
// retorne un objeto con métodos para increment(), decrement(), getValue(), utilizando un closure
// para mantener el estado

const counter = (function createCounter() {
    let counter = 0
    function changeValue(val){
        counter += val
    }
    return {
        increment() {
            changeValue(1)
        },
        decrement() {
            changeValue(-1)
        },
        getValue() {
            return counter
        }
    }
})()

console.log(counter.getValue()) // Muestra el valor 0
counter.increment()
counter.increment()
console.log(counter.getValue()) // Muestra el valor 2
counter.decrement()
counter.decrement()
counter.decrement()
console.log(counter.getValue()) // Muestra el valor -1

// 5. Crea una función sumManyTimes(multiplier, ...numbers) que primero sume todos los números
// (Usando parámetros rest) y luego multiplique el resultado por multiplier

function sumManyTimes(multiplier, ...numbers) {
    let result = 0
    for(let number of numbers) {
        result += number
    }
    console.log(result)
    return result * multiplier
}

console.log(sumManyTimes(2, 1, 2, 3))

// 6. Crea un callback que se invoque con el resultado de la suma de todos
// los números que se le pasan a una función

function myCallback(callback, ...data) {
    const sum = function (...data) {
        let suma = 0
        for(let number of data){
            suma += number
        }
        return suma
    }
    callback(sum(...data))
}

function showSum(show) {
    console.log(show)
}

myCallback(showSum, 1, 2, 3, 4)

// 7. Desarrolla una función parcial.

function mult (a) {
    return (b, c) => a * (b + c) // Se hace uso de una Arrow Function
}

const multBy4 = mult(4)

console.log(multBy4(2, 2))

// 8. Implementa un ejemplo que haga uso de Spread
const numbers = [1, 2, 3]
function sum2(a, b,c) {
    return a + b + c
}
console.log(sum2(1, 2)) //Esto no tira error por entregar menos argumentos de los que pide la función
console.log(sum2(...numbers)) // Ha desempaquetado/expandido el array

// 9. Implementa un retorno implícito

const due = x => x*2 // x => x*2
console.log(due(4))

// 10. Haz uso del this lexico
const handler = {
    name : "Alvaro handler",
    greeting: function() {
        console.log(`Hola ${this.name}`)
    },
    arrowGreeting: () => { // La función arrow no coge el contexto del objeto
        console.log(`Hola ${this.name} desde la arrow function`)
    } // Unlike functions defined with the function syntax, arrow functions do not have their own this
    // (this is one of the reasons they exist).
}

handler.greeting()
handler.arrowGreeting()