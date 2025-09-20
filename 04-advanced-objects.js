// Objetos avanzados

// Prototipos y Herencia

// Prototipos. Mecanismos por el cual los objetos pueden heredar propiedades de otro objeto. Todos los objetos tienen un prototipo asociado

let person = {
    name: "Alvaro",
    age: 30,
    greet() {
        console.log(`hola, soy ${this.name}`)
    }
}

console.log(person.__proto__)
console.log(Object.getPrototypeOf(person))

person.sayAge = function () {
    console.log(`Hola tengo ${this.age} años`)
}

console.log(person)
person.sayAge()

// Herencia. Capacidad de heredar información

let programmer = Object.create(person)
programmer.name = "Pepe"
programmer.language = "JavaScript"

console.log(programmer.language)
console.log(programmer.name)

programmer.greet()
programmer.sayAge()
console.log(person.name) 

// Métodos estáticos y de instancia

function persona(name, age) {
    this.name = name
    this.age = age
}

persona.prototype.greet = function greet() {
    console.log(`hola, soy ${this.name}`)
}

let newPerson = new persona("Alvaro", 30)

newPerson.greet()
var properties = Object.keys(newPerson)
console.log(properties)

// Métodos avanzados

// assign

let person_core = {name : "Alvaro"}
let person_details = {age : 37, alias : "Alvariño"}

let full_person = Object.assign(person_core, person_details) // Objeto que es una combinación de dos con .assign()
console.log(full_person)

// keys, values, entries. Operaciones dentro de los objetos

console.log(Object.keys(full_person))
console.log(Object.values(full_person))
console.log(Object.entries(full_person)) // Devuelven listas

