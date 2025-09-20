// Clases avanzadas

class Person {
    constructor(name, age) {
        this.name = name
        this.age = age
    }

    greet() {
        console.log(`hola, soy ${this.name} y tengo ${this.age} años`)
    }
}

const person = new Person("Alvaro", 30)
person.greet()

console.log(person)

// Y si quisiera añadir añadirle una nueva función a la instancia?

person.sayAge = function () {
    console.log(`Hola tengo ${this.age} años`)
}

person.sayAge()

// Clases abstractas. Es la clase que no podemos usar como instancia. Se usa de cara a aprovechar esas funciones que tiene de base para así crear instancias de otras clases que sí se especializan

class Animal {
    constructor(name) {
        if(new.target === Animal) { // Mecanismo que se suele usar habitualmente para evitar la instanciación de la clase abstracta
            throw new Error("No se puede instanciar una clase abstracta")
        }
        this.name = name
    }
    make_sound(){
        console.log("Este método tiene que ser implementado por la subclase")
    }
}

//const animal = new Animal("AnimalAlvaro")     Esto ya daría error
// console.log(animal)
// animal.make_sound()

//Polimorfismo

class Cat extends Animal {
    make_sound() {
        console.log("miau!")
    }
}
class Dog extends Animal {
    make_sound() {
        console.log("guau!")
    }
}

const cat = new Cat("AlvaroCat")
console.log(cat)
cat.make_sound()

const dog = new Dog("AlvaroDog")
console.log(dog)
dog.make_sound()

// Mixins. Técnica para compartir funcionalidades entre diferentes clases pero sin usar Herencia

const FlyMixin = {
    fly() {
        console.log("Está volando")
    },
    land () {
        console.log("Está aterrizando")
    }
}

class Pajaro extends Animal {

}

class Dragon extends Animal {

}

Object.assign(Pajaro, FlyMixin) // LLeva las propiedades del objeto de la derecha al objeto de la izquierda

const pajaro = new Pajaro("Pajarillo")

console.log(pajaro.name)
Pajaro.fly()
Pajaro.land()

// Patrón singleton (Patrón de diseño). CIertas convenciones que podemos seguir para resolver problemas
// Se asegura que una clase solo puede instanciarse una vez

class Session {
    constructor(name) {
        if(Session.instance) {
            return Session.instance
        }
        this.name = name
        Session.instance = this // Aquí nos aseguramos que solo exista una instancia. Ya que el if no se ejecuta con anterioridad
    }
}

const session1 = new Session("Alvaro")
const session2 = new Session("Pepe")
console.log(session1)
console.log(session2)
console.log(session1 === session2)

// Symbol. Primitivo. Identificador único e inmutable. Se suele utilizar paar evitar colisiones con nombres de propiedades de Objeto

const ID = Symbol("id")

class User {
    constructor(name) {
        this.name = name
        this[ID] = Math.random()
    }

    getID() {
        return this[ID]
    }
}

const user = new User("Alvaro")
console.log(user.name)
console.log(user.ID)
console.log(user[ID]) // Es una propiedad "semiprivada". En principio no tenemos acceso a ella.

// user[ID] = 12345        // A no ser que "acertemos" con el nombre. Ya podríamos acceder
// console.log(user[ID])
console.log(user.getID()) // La manera de hacerlo ahora es declarando las propiedades de la clase con #

// instanceof. Comprobaciones de instancia

class Car {

}

const car = new Car

console.log(car instanceof Car) // La variable coche es instancia de la clase Car

// create. Crear un objeto basándonos en el prototipo

const anotherCar = Object.create(Car.prototype) // Necesito usar la propiedad prototype

console.log(anotherCar instanceof Car)

// proxy. Nos sirve para interceptar y personalizar el comportamiento de esta clases. Podríamos usarlos como mecanismos de seguridad/validar

const handler = {
    get(target, property) {
        console.log(`Se accede a la propiedad ${property}`)
        return target[property]
    },
    set(target, property, value) {
        if(property === "balance" && value < 0) {
            throw new Error("El saldo no puede ser negativo")
        }
        target[property] = value
        console.log(`Se ha cambiado el ${property} a ${value}`)
    }
}

class BankAccount {
    constructor(balance) {
        this.balance = balance
    }
}

const account = new Proxy(new BankAccount(100), handler)
console.log(account.balance)


account.balance = 50
console.log(account.balance)