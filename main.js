// Sistema interactivo de solicitud de datos 
const nombre = document.getElementById('nombre')
const edad = document.getElementById('edad')
const formulario = document.getElementById('sistemaForm')

formulario.addEventListener('submit', (e) => {
    e.preventDefault()

    if (nombre.value.trim() === '') {
        alert('Por favor, ingresa tu nombre.')
        return
    } else if (/\d/.test(nombre.value)) {
        alert('Por favor, ingresa un nombre válido.')
        return
    }

    if (edad.value === '') {
        alert('Por favor, ingresa tu edad.')
        return
    } else if (edad.value < 18) {
        alert(`Hola ${nombre.value}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`)
    } else {
        alert(`Hola ${nombre.value}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
    }
    formulario.reset()

})