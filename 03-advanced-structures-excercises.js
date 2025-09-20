// 1. Utiliza map, filter y reduce para crear un ejemplo diferente al usado en la teoría
let words = ["Alvaro", "Jose", "Marcos", "Pepe"]

let mappedWords = words.map(element => element.length)
console.log(mappedWords)

let filteredWords = words.filter(element => element.length === 4)
console.log(filteredWords)

let reducedWords = words.reduce((result, current) => result + " " + current)
console.log(reducedWords)


// 2. Dado un array de números, crea uno nuevo con dichos números elevados al cubo y filtra sólo los números pares

let numbers = [1, 2, 3, 4, 5]
let filteredNumbersExp2 = numbers.map(element => element ** 2).filter(element => element % 2 === 0)
console.log(filteredNumbersExp2)

// 3. Utiliza flat y flatMap para crear un ejemplo diferente al de la teoría
let exampleArray = [[1, 2, 3, 4],["0", ["Alvaro", "Gonzalez"]], 5]
let flattenedExampleArray = exampleArray.flat(1)
console.log(flattenedExampleArray)


nestedArray = [[[1 ,2]], 3, "No"]
let exampleFlatMapped = nestedArray.flatMap((element) => element.length === 2 ? element.length : element)
console.log(exampleFlatMapped)

// 4. Ordena un array de números de mayor a menor

let unsortedArray = [8, 1, 6, 9, 4, 2, 4, 6, 7]
let sortedArray = unsortedArray.sort()
console.log(sortedArray)

// 5. Dados dos sets, encuentra la unión, intersección y diferencia de ellos

setA = new Set([1, 2, 3])
setB = new Set([3, 4, 5, 7])

const union = new Set([...setA, ...setB])
console.log(union)

const inter = new Set([...setA].filter(element => setB.has(element)))
console.log(inter)

const diff = new Set([...setA].filter(element => !setB.has(element)))
console.log(diff)


// 6. Itera los resultados del ejercicio anterior

union.forEach(element => console.log(element + " En la union"))
inter.forEach(element => console.log(element + " En la intersección"))
diff.forEach(element => console.log(element + " En la diferencia"))

// 7. Crea un mapa que almacene información de usuarios (nombre, edad y email) e itera los datos

let myMap = new Map([
    ["name", ["Alvaro", "Paco", "Manolo"]],
    ["edad", [30, 15, 20]],
    ["email", ["sisoy@gmail.com", "nosoy@gmail.com", "sisoy2@gmail.com"]],
])

myMap.forEach((value, key) => console.log(`${key} : ${value}`)) // Necesito usar las palabra clave. Detalle: están invertidos key-value

// 8. Dado el mapa anterior, crea un array con los nombres

let namesFromMap = Array.from(myMap.get("name"))
console.log(namesFromMap)

// 9. Dado el mapa anterior, obtén un array con los email de los usuarios mayores de edad y transfórmalo en un set
let emailsFromMap = Array.from(myMap.get("email"))
let agesFromMap = Array.from(myMap.get("edad"))
let emailsFilteredfromMap = emailsFromMap.filter((email, index) => agesFromMap[index] >= 18)

const setFromMap = new Set(emailsFilteredfromMap)
console.log(setFromMap)

// 10. Transforma el mapa en un objeto, a continuación, transforma el objeto en un mapa con clave el email de cada usuario y como valor todos los datos del usuario

const objectFromMap = (map) => Object.fromEntries(map.entries())
console.log(objectFromMap(myMap))
