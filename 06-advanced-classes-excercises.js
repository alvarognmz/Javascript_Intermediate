// 1. Agrega una función al prototipo de un objeto
object1 = {
    name : "Alvaro",
    age : 30,

    saludar() {
        console.log("Está saludando")
    }
}

console.log(Object.getPrototypeOf(object1))
console.log(object1.__proto__)

object1.reverence = function (){
    console.log(`${this.name} hace una reverencia`)
}

object1.reverence()

// 2. Crea un objeto que herede de otro

const object2 = Object.create(object1)
// El ejercicio sería hasta ahí

var properties = Object.keys(object2)
console.log(properties)
object2.name = "Pepe"
console.log(object2)

// 3. Define un método de instancia en un objeto

object3 = {
    name : "Nico",
    age : 20,

    saludar() {
        console.log("Está saludando")
    }
}


// 4. Haz uso de get() y set() en un objeto

const object4 = {
    name : "cuatro cuatrez",
    age : 20,

    saludar() {
        console.log(`${this.name} está saludando`)
    },
    get sayName() {
        console.log(`se ha accedido al nombre de ${this.name}`)
    },
    set property(value) {
        this.name = value
        console.log(`Se ha cambiado la propiedad a ${this.name}`)
    }
}

console.log(object4.sayName)
object4.property = "Pequita"
object4.saludar()

// 5. Utiliza la operación assign en un objeto

let coche = {
    marca : "Fea",
    modelo: "Más fea aún",
}

let coche_details = {
    color : "El más feo que haya",
    consumo () {
        console.log("Además consumo muchísima gasolina")
    }
}

let cocheWithDetails = Object.assign(coche, coche_details)

let propertiesOfCar = Object.keys(cocheWithDetails)
console.log(propertiesOfCar)

// 6. Crea una clase abstracta

class AbstractMachine {
    constructor(name) {
        if(new.target === AbstractMachine) {
            throw new Error("La clase abstracta no la instanciamos")
        }
        this.name = name
    }
    consumeEnergia() {
        throw new Error("Este método debe ser implementado en la subclase")
        console.log("Está chupando energía")
    }
}

// 7. Utiliza polimorfismo en clases diferentes

class Bike extends AbstractMachine {
    constructor(name){
        super(name)
    }
    hace_ruido() {
        console.log("Brrrumm")
    }
    consumeEnergia() {
        console.log("Está chupando energía")
    }
}
class Bus extends AbstractMachine {
    constructor(name) {
        super(name)
    }
    hace_ruido() {
        console.log("Brrrummmmmmm más fuerte")
    }
    consumeEnergia() {
        console.log("Está chupando energía")
    }
}

let bike = new Bike("Bike voladora")
let bus = new Bus("Bus volador")

bike.hace_ruido()
bus.hace_ruido()

// 8. Implementa un Mixin

const MoveMixin = { // En un objeto "almacenamos" métodos o propiedades para llevarlos a otras clases
    moveForward() {
        console.log("El objeto se mueve hacia delante")
    },
    moveBackwards() {
        console.log("El objeto se mueve hacia atrás")
    },
    moveRight() {
        console.log("El objeto se mueve hacia la derecha")
    },
    moveLeft() {
        console.log("El objeto se mueve hacia la izquierda")
    }
}

class Helicopter extends AbstractMachine {
    constructor(name) {
        super(name)
    }
}

Object.assign(Helicopter.prototype, MoveMixin) // Para tener todos los métodos de MoveMixin en las instancias de Helicopter
                                    // tenemos que asignarlos al prototipo, no al constructor (sin el .prototype)

let helicopter = new Helicopter("Mastodonte")

let propertiesOfHelicopter = Object.keys(Helicopter)
console.log(propertiesOfHelicopter)

helicopter.moveBackwards() // 
// Helicopter.moveBackwards() // Con la clase no funcionaría

// 9. Implementa un Singleton

class Hero {
    constructor(name) {
        if(Hero.instance) {
            return Hero.instance
        }
        this.name = name
        Hero.instance = this // Una vez instanciada la clase, si intentamos instanciarla de nueva, saltará el if implementado
    }
}

let ourHero = new Hero("SuperAlvaro") // Primera instanciación
console.log(ourHero.name)

let anotherHero = new Hero("SuperNico") // Segunda instanciación
console.log(anotherHero.name)

// 10. Desarrolla un Proxy

class Car {
    constructor(matricula, marca) {
        this.matricula = matricula,
        this.marca = marca
    }
}

const handler = { // El handler del proxy es un objeto, no una clase
    get(target, property) {
        console.log(`Se ha accedido a consultar la ${property}:`)
        return target[property]
    },
    set(target, property, value) {
        target[property] = value
        console.log(`Se ha cambiado el valor de ${property} a:`)
        return target[property]
    }
}

const fixAsset = new Proxy(new Car("4359 BWM", "Pepinazo"), handler)

console.log(fixAsset.matricula)
console.log(fixAsset.marca = "Una marca fea")