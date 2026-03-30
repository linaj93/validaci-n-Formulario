const submitFunction = (event) => {
   if (!validarFormulario()){
    event.preventDefault();
   } else{
    event.preventDefault();
    
    alert(
            'Los datos enviados fueron: \n' +
            'nombre: ' + document.getElementById('nombre').value + '\n' +
            'apellido: ' + document.getElementById('apellido').value + '\n' +  
            'documento: ' + document.getElementById('documento').value + '\n' +
            'email: ' + document.getElementById('email').value + '\n' +
            'edad: ' + document.getElementById('edad').value + '\n' +  
            'actividad: ' + document.getElementById('actividad').value + '\n' +
            'nivelEstudio: ' + document.getElementById('nivelEstudio').value + '\n'       

        )
   }
    
}

document.getElementById('formulario').addEventListener('submit', submitFunction) // escucha el envio del formulario

// validacion campo texto
function validarFormulario(){
    const camposTexto = document.querySelectorAll('input[type="text"]');
    let validacionCorrecta = true;

    camposTexto.forEach(campo => {
        let errorCampo = document.getElementById('error' + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)) // error + la primera letra en mayuscula
        if(campo.value.length == ''){
            mostrarError(errorCampo, '¡Este campo es requerido!')
            validacionCorrecta = false    

        }else if(campo.value.length > 0 && campo.value.length < 3){
            mostrarError(errorCampo, '¡Este campo debe tener al menos 3 caracteres!')
            validacionCorrecta = false
        }else{
            ocultarError(errorCampo)
        }
    })

//validacion de email
    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail')

    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ // este regex valida que el formato de email sea valido
        ocultarError(errorEmail)
    }else{
        mostrarError(errorEmail, '¡Ingresa un correo valido!')
        validacionCorrecta = false

    }

    // validacion de edad
    const edad = document.getElementById('edad');
    const errorEdad = document.getElementById('errorEdad')

    if(edad.value < 18 ){
        mostrarError( errorEdad, "¡Debes ser mayor de 18 años para registrarte!")
        validacionCorrecta = false
    }else {
        ocultarError(errorEdad)
    }

    const actividad = document.getElementById('actividad');
    const errorActividad = document.getElementById('errorActividad')  

    if(actividad.value == ''){
        mostrarError(errorActividad, '¡Por favor, escoje una Actividad!')
        validacionCorrecta = false;

    }else{
        ocultarError(errorActividad)
    }

    // validacion nivel estudio
    const nivelEstudio = document.getElementById('nivelEstudio');
    const errorNivelEstudio = document.getElementById('errorNivelEstudio')
    
    if(nivelEstudio.value == ''){
        mostrarError(errorNivelEstudio, '¡Por favor, escoje un nivel de estudio!')
        validacionCorrecta = false
    }else{
        ocultarError(errorNivelEstudio)
    }

    // validacion terminos y condiciones
    const aceptoTerminos = document.getElementById('aceptoTerminos');
    const errorAceptoTerminos = document.getElementById('errorAceptoTerminos')

    if (!aceptoTerminos.checked) {
        mostrarError(errorAceptoTerminos, '¡Debes aceptar terminos y condiciones!')
        validacionCorrecta = false        
    }else{
        ocultarError(errorAceptoTerminos)
    }

    return validacionCorrecta // esto dira se el formulario es o no valido 

}

const mostrarError =(elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = "block";
}

const ocultarError =(elemento) => {
    elemento.textContent = '';
    elemento.style.display = "none";
}