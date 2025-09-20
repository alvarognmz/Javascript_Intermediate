// Estructuras avanzadas

// Arrays avanzados

// Métodos funcionales

// forEach

let numbers = [1, 2, 3, 4, 5, 6]

numbers.forEach(element => console.log(element))

// map

let doubled = numbers.map(element => element * 2)
console.log(doubled)

// filter

let evens = numbers.filter(element => element % 2 === 0)
console.log(evens)

// reduce

let sum = numbers.reduce((result, current) => result + current)
console.log(sum)

// Manipulación 

// flat

let nestedArray = [1, [2,[3, [4]]]]
let flatArray = nestedArray.flat(1)
console.log(flatArray)
let flatArray2 = nestedArray.flat(2)
console.log(flatArray)
let flatArray3 = nestedArray.flat(3)
console.log(flatArray)

// flatMap

let phrases = ["Hola Mundo", "Hello World"]

let words= phrases.flatMap(phrase => phrase.split(" "))
console.log(words)

// Ordenación

let unsorted = [1, 5, 9, 2, 4]
let sortedArray = unsorted.sort()

console.log(sortedArray)

// reverse

sortedArray.reverse()
console.log(sortedArray)

// Búsqueda

console.log(sortedArray.includes(4))
console.log(sortedArray.includes(8))

// find

let firstEven = sortedArray.find(element => element % 2 === 0)
console.log(firstEven)

// findIndex

let firstEvenIndex = sortedArray.findIndex(element => element % 2 === 0)
console.log(firstEvenIndex)

// Sets avanzados

// Operaciones
// Eliminación de duplicados
const numbersArray = [ 1, 2, 2, 3, 4, 5, 6, 6]
const numbersSet = [... new Set(numbersArray)]
console.log(numbersSet)

// Unión

const setA = new Set([1, 2, 3])
const setB = new Set([2, 3, 4, 5])
const union = new Set([...setA, ...setB])
console.log(union)

// Intersección

const intersection = new Set([...setA].filter(element => setB.has(element)))
console.log(intersection)

// Diferencia

const difference = new Set([...setA].filter(element => !setB.has(element)))
console.log(difference)

// Conversión

console.log([...setA])

//  Iteración

// forEach

setA.forEach(element => console.log(element))

// Maps avanzados

let myMap = new Map([
    ["name", "Alvaro"],
    ["edad", 37]
])

myMap.forEach((value, key) => console.log(`${key}: ${value}`))

// Conversión
// Map a Array

const arrayFromMap = Array.from(myMap)
console.log(arrayFromMap)

// Mapa a dict

const objectFromMap = Object.fromEntries(myMap)
console.log(objectFromMap)

// objeto a mapa

const mapFromObject = new Map(Object.entries(objectFromMap))
console.log(mapFromObject)