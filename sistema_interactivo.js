

let nombre = prompt('¿Cuál es tu nombre?') // Solicita el nombre del usuario
let edad = parseInt(prompt('¿Cuántos años tienes?')) // Solicita la edad y la convierte a entero

if (isNaN(edad)) { // Verifica si la edad ingresada no es un número válido
    console.error("Error: Por favor, ingresa una edad válida en números.")
} else if (edad < 18) {// Verifica si la edad es menor a 18
    alert(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`)
} else { // Verifica si la edad es mayor o igual a 18
    alert(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
}