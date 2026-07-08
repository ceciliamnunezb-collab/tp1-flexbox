const nombre = document.getElementById('nombre');
const email = document.getElementById('email');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');
const edad = document.getElementById('edad');
const telefono = document.getElementById('telefono');
const direccion = document.getElementById('direccion');
const ciudad = document.getElementById('ciudad');
const codigoPostal = document.getElementById('codigoPostal');
const dni = document.getElementById('dni');

const errorNombre = document.getElementById('errorNombre');
const errorEmail = document.getElementById('errorEmail');
const errorPassword = document.getElementById('errorPassword');
const errorPassword2 = document.getElementById('errorPassword2');
const errorEdad = document.getElementById('errorEdad');
const errorTelefono = document.getElementById('errorTelefono');
const errorDireccion = document.getElementById('errorDireccion');
const errorCiudad = document.getElementById('errorCiudad');
const errorCodigoPostal = document.getElementById('errorCodigoPostal');
const errorDni = document.getElementById('errorDni');

const formSuscripcion = document.getElementById('formSuscripcion');
const tituloForm = document.getElementById('titulo-form');



function tieneLetra(texto) {
    for (let i = 0; i < texto.length; i++) {
        const caracter = texto[i].toLowerCase();
        if (caracter >= 'a' && caracter <= 'z') {
            return true;
        }
    }
    return false;
}

function tieneNumero(texto) {
    for (let i = 0; i < texto.length; i++) {
        const caracter = texto[i];
        if (caracter >= '0' && caracter <= '9') {
            return true;
        }
    }
    return false;
}

function esSoloNumeros(texto) {
    for (let i = 0; i < texto.length; i++) {
        const caracter = texto[i];
        if (caracter < '0' || caracter > '9') {
            return false;
        }
    }
    return true;
}


function validarNombre() {
    const valor = nombre.value;
    if (valor.length > 6 && valor.includes(' ')) {
        errorNombre.textContent = '';
        return true;
    } else {
        errorNombre.textContent = 'Debe tener más de 6 letras y al menos un espacio';
        return false;
    }
}

nombre.addEventListener('blur', validarNombre);

nombre.addEventListener('focus', function() {
    errorNombre.textContent = '';
});


function validarEmail() {
    const valor = email.value;
    const tieneArroba = valor.includes('@');
    const tienePunto = valor.includes('.');
    const tieneEspacio = valor.includes(' ');

    if (tieneArroba && tienePunto && !tieneEspacio && valor.length > 5) {
        errorEmail.textContent = '';
        return true;
    } else {
        errorEmail.textContent = 'Formato de email inválido';
        return false;
    }
}

email.addEventListener('blur', validarEmail);
email.addEventListener('focus', function() {
    errorEmail.textContent = '';
});


function validarPassword() {
    const valor = password.value;
    if (valor.length >= 8 && tieneLetra(valor) && tieneNumero(valor)) {
        errorPassword.textContent = '';
        return true;
    } else {
        errorPassword.textContent = 'Mínimo 8 caracteres, con letras y números';
        return false;
    }
}

password.addEventListener('blur', validarPassword);
password.addEventListener('focus', function() {
    errorPassword.textContent = '';
});


function validarPassword2() {
    if (password2.value === password.value && password2.value.length > 0) {
        errorPassword2.textContent = '';
        return true;
    } else {
        errorPassword2.textContent = 'Las contraseñas no coinciden';
        return false;
    }
}

password2.addEventListener('blur', validarPassword2);
password2.addEventListener('focus', function() {
    errorPassword2.textContent = '';
});


function validarEdad() {
    const valor = edad.value;
    const numero = Number(valor);

    if (esSoloNumeros(valor) && valor.length > 0 && numero >= 18) {
        errorEdad.textContent = '';
        return true;
    } else {
        errorEdad.textContent = 'Debe ser un número entero mayor o igual a 18';
        return false;
    }
}

edad.addEventListener('blur', validarEdad);
edad.addEventListener('focus', function() {
    errorEdad.textContent = '';
});


function validarTelefono() {
    const valor = telefono.value;
    if (esSoloNumeros(valor) && valor.length >= 7) {
        errorTelefono.textContent = '';
        return true;
    } else {
        errorTelefono.textContent = 'Mínimo 7 dígitos, sin espacios ni guiones';
        return false;
    }
}

telefono.addEventListener('blur', validarTelefono);
telefono.addEventListener('focus', function() {
    errorTelefono.textContent = '';
});


function validarDireccion() {
    const valor = direccion.value;
    if (valor.length >= 5 && valor.includes(' ') && tieneLetra(valor) && tieneNumero(valor)) {
        errorDireccion.textContent = '';
        return true;
    } else {
        errorDireccion.textContent = 'Mínimo 5 caracteres, con letras, números y espacio';
        return false;
    }
}

direccion.addEventListener('blur', validarDireccion);
direccion.addEventListener('focus', function() {
    errorDireccion.textContent = '';
});


function validarCiudad() {
    if (ciudad.value.length >= 3) {
        errorCiudad.textContent = '';
        return true;
    } else {
        errorCiudad.textContent = 'Mínimo 3 caracteres';
        return false;
    }
}

ciudad.addEventListener('blur', validarCiudad);
ciudad.addEventListener('focus', function() {
    errorCiudad.textContent = '';
});


function validarCodigoPostal() {
    if (codigoPostal.value.length >= 3) {
        errorCodigoPostal.textContent = '';
        return true;
    } else {
        errorCodigoPostal.textContent = 'Mínimo 3 caracteres';
        return false;
    }
}

codigoPostal.addEventListener('blur', validarCodigoPostal);
codigoPostal.addEventListener('focus', function() {
    errorCodigoPostal.textContent = '';
});


function validarDni() {
    const valor = dni.value;
    if (esSoloNumeros(valor) && (valor.length === 7 || valor.length === 8)) {
        errorDni.textContent = '';
        return true;
    } else {
        errorDni.textContent = 'Debe tener 7 u 8 dígitos';
        return false;
    }
}

dni.addEventListener('blur', validarDni);
dni.addEventListener('focus', function() {
    errorDni.textContent = '';
});


formSuscripcion.addEventListener('submit', function(evento) {

    evento.preventDefault();

    const nombreOk = validarNombre();
    const emailOk = validarEmail();
    const passwordOk = validarPassword();
    const password2Ok = validarPassword2();
    const edadOk = validarEdad();
    const telefonoOk = validarTelefono();
    const direccionOk = validarDireccion();
    const ciudadOk = validarCiudad();
    const codigoPostalOk = validarCodigoPostal();
    const dniOk = validarDni();

    const todoOk = nombreOk && emailOk && passwordOk && password2Ok && edadOk && telefonoOk && direccionOk && ciudadOk && codigoPostalOk && dniOk;

    if (todoOk) {
        alert(
            'Suscripción exitosa:\n\n' +
            'Nombre: ' + nombre.value + '\n' +
            'Email: ' + email.value + '\n' +
            'Edad: ' + edad.value + '\n' +
            'Teléfono: ' + telefono.value + '\n' +
            'Dirección: ' + direccion.value + '\n' +
            'Ciudad: ' + ciudad.value + '\n' +
            'Código postal: ' + codigoPostal.value + '\n' +
            'DNI: ' + dni.value
        );
    } else {
        alert('Hay errores en el formulario, revisá los campos marcados en rojo.');
    }

});