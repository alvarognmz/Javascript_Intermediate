// Programación asíncrona

// Código síncrono

console.log("inicio")


console.log("Fin")

// Event Loop (Bucle de Eventos). 

// Componentes del Event Loop:
// Callstack (Pila de ejecución). Donde se acaban ejecutando las funciones en orden
// Web APIs o Node.js
// Task queue and MicrotasksQueue. Aquí es donde se van a almacenar las funciones que tienen que ejecutarse cuando la Callstack esté vacío

// FLujo del Event Loop:
// 1. Call Stack
// 2. Operaciones asíncronas -> WEB APIs o Node.js
// 3. Operación termina -> TaskQueue or MicroTaskQueue
// 4. Si el Call Stack está vacío -> Mueve tareas del MicroTaskQUeue o TaskQueue al Call Stack
// 5. El proceso se repite. JavaScript tiene un proceso que continuamente está haciendo esto

// Código asíncrono

//Callbacks

console.log("Inicio") // Esto iría al Call Stack

setTimeout(() => { // Esto iría a operaciones asíncronas
    console.log("Se ejecuta después de dos segundos")
}, 2000) // Al setTimeout se le puede pasar el Timeout en el que se va a ejecutar

console.log("Fin") // Esto iría al Call Stack

// Problema: CallbackHell

function step1 (callback) {
    setTimeout(() => {
        console.log("Paso 1 completado")
        callback()
    }, 1000)
}
function step2 (callback) {
    setTimeout(() => {
        console.log("Paso 2 completado")
        callback()
    }, 1000)
}
function step3 (callback) {
    setTimeout(() => {
        console.log("Paso 3 completado")
        callback()
    }, 1000)
}

step1(() => {
    step2(() => {
        step3(() => {
            console.log("Todos los pasos completados")
        })
    })
})

// Promesas. Mecanismo como alternativa para solucionar los problemas ocasionados por los callback hell. 
// Una promesa es un valor que puede estar disponible ahora, en el futuro o puede que nunca vaya a estar disponible
// Yo desencadeno una acción en segundo plano (una acción asícrona) pero no sé qué puede pasar.

const promise = new Promise((resolve, reject) => {
    setInterval(() => {
        const ok = true
        if(ok) {
            resolve("operación exitosa")
        } else {
            reject("Se ha producido un error")
        }
    }, 4000)
} ) 
// El estado inicial de una promesa es "Pendiente" (Aún no se ha completado la operación)

promise.then(result => {
    console.log(result)
}).catch(error => {
    console.log(error)
}) // también tenemos .finally() para implementar un bloque de código que se ejecute siempre

// Encadenamiento de promesas
function step1Promise(){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Paso 1 con promesa completado")
            resolve()
        }, 1000)
    })
}
function step2Promise(){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Paso 2 con promesa completado")
            resolve()
        }, 1000)
    })
}
function step3Promise(){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Paso 3 con promesa completado")
            resolve()
        }, 1000)
    })
}

step1Promise()
    .then(step2Promise)
    .then(step3Promise)
    .then(() => {
        console.log("Todos los pasos de la promesa completados")
    })

// Async/Await Mecanismo para convertir en asíncrono una función cualquiera

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

async function process() {
    console.log("Inicio del proceso")
    await wait(7000)
    console.log("Fin del proceso")
}

process()