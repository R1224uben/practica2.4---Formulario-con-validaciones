const inputEdad = document.getElementById("edad");
const msgEdad = document.getElementById("msgEdad");

inputEdad.addEventListener("input", () => {
    const valor = inputEdad.value;
    const edad = Number(valor);

    // Sirve para que no se guarde el aspecto de los colores
    inputEdad.classList.remove("campo-error", "campo-ok");
    msgEdad.classList.remove("msg-error", "msg-ok");

    // Vacío o no es número
    if (valor === "" || isNaN(edad)) {
        msgEdad.textContent = "Debe ser un número";
        inputEdad.classList.add("campo-error");
        msgEdad.classList.add("msg-error");
        return;

    }

    // Fuera de rango
    if (edad < 16 || edad > 60) {
        msgEdad.textContent = "Rango 16 a 60";
        inputEdad.classList.add("campo-error");
        msgEdad.classList.add("msg-error");
        return;
    }

    // Cuando es correcto 
    msgEdad.textContent = "Edad válida";
    inputEdad.classList.add("campo-ok");
    msgEdad.classList.add("msg-ok");
});


const inputEmail = document.getElementById("email");
const msgEmail = document.getElementById("msgEmail");

inputEmail.addEventListener("input", () => {
    const valor = inputEmail.value;

    inputEmail.classList.remove("campo-error", "campo-ok");
    msgEmail.classList.remove("msg-error", "msg-ok");

    // Vacío
    if (valor === "") {
        msgEmail.textContent = "El email es obligatorio";
        inputEmail.classList.add("campo-error");
        msgEmail.classList.add("msg-error");
        return;
    }

    // No contiene @
    if (!valor.includes("@")) {
        msgEmail.textContent = "Debe contener @";
        inputEmail.classList.add("campo-error");
        msgEmail.classList.add("msg-error");
        return;
    }

    // Si contiene yahoo
    if (valor.includes("yahoo.")) {
        msgEmail.textContent = "No se puede con yahoo";
        inputEmail.classList.add("campo-error");
        msgEmail.classList.add("msg-error");
        return;
    }

    // Válido
    msgEmail.textContent = "Email válido";
    inputEmail.classList.add("campo-ok");
    msgEmail.classList.add("msg-ok");
});

const inputCiclo = document.getElementById("ciclo");
const msgCiclo = document.getElementById("msgCiclo");

inputCiclo.addEventListener("input", () => {
    const valor = inputCiclo.value;

    inputCiclo.classList.remove("campo-error", "campo-ok");
    msgCiclo.classList.remove("msg-error", "msg-ok");

    // Vacío
    if (valor === "") {
        msgCiclo.textContent = "Esto es obligatorio";
        inputCiclo.classList.add("campo-error");
        msgCiclo.classList.add("msg-error");
        return;
    }

    // Válido
    msgCiclo.textContent = "Ciclo válido";
    inputCiclo.classList.add("campo-ok");
    msgCiclo.classList.add("msg-ok");
});

const inputAceptar = document.getElementById("aceptar");
const msgAcepto = document.getElementById("msgAcepto");

inputCiclo.addEventListener("input", () => {
    const valor = inputCiclo.value;

    inputCiclo.classList.remove("campo-error", "campo-ok");
    msgCiclo.classList.remove("msg-error", "msg-ok");

    // Vacío
    if (valor === "") {
        msgCiclo.textContent = "Esto es obligatorio";
        inputCiclo.classList.add("campo-error");
        msgCiclo.classList.add("msg-error");
        return;
    }

    // Válido
    msgCiclo.textContent = "Ciclo válido";
    inputCiclo.classList.add("campo-ok");
    msgCiclo.classList.add("msg-ok");
});

const divBox = document.getElementById("mods");
const msgMods = document.getElementById("msgMods");

divBox.addEventListener("change", () => {
    const checkboxes = divBox.querySelectorAll('input[type="checkbox"]');
    let contador = 0;

    // Bucle FOR
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            contador++;
        }
    }

    // Limpiar clases
    msgMods.classList.remove("msg-error", "msg-ok");

    // Caso de que sea menor de dos
    if (contador < 2) {
        msgMods.textContent = "Debe haber al menos 2 casillas marcadas";
        msgMods.classList.add("msg-error");
    } else {
        msgMods.textContent = "Selección correcta";
        msgMods.classList.add("msg-ok");
    }
});

const condiciones = document.getElementById("acepto");
const msgCondiciones = document.getElementById("msgAcepto");

condiciones.addEventListener("change", () => {

    // Limpiar clases
    condiciones.classList.remove("campo-error", "campo-ok");
    msgCondiciones.classList.remove("msg-error", "msg-ok");

    if (condiciones.checked) {
        msgCondiciones.textContent = "Acepto condiciones seleccionado";
        condiciones.classList.add("campo-ok");
        msgCondiciones.classList.add("msg-ok");
    } else {
        msgCondiciones.textContent = "Debe aceptar las condiciones";
        condiciones.classList.add("campo-error");
        msgCondiciones.classList.add("msg-error");
    }
});

const enviar = document.getElementById("btnEnviar");
const recargar = document.getElementById("btnReload");
const limpiar = document.getElementById("btnReset");

// Caso de recargar la página
recargar.addEventListener("click", () => {
    location.reload();
});

//Alret con lo que esta mal
const form = document.getElementById("formMatricula");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let errores = [];

    const edad = Number(inputEdad.value);
    if (inputEdad.value === "" || isNaN(edad) || edad < 16 || edad > 60) {
        errores.push("Edad");
    }

    const email = inputEmail.value;
    if (email === "" || !email.includes("@") || email.includes("yahoo.")) {
        errores.push("Email");
    }

    if (inputCiclo.value === "") {
        errores.push("Ciclo");
    }

    const checks = divBox.querySelectorAll('input[type="checkbox"]');
    let cont = 0;
    for (let i = 0; i < checks.length; i++) {
        if (checks[i].checked) cont++;
    }
    if (cont < 2) {
        errores.push("Módulos");
    }

    if (!condiciones.checked) {
        errores.push("Aceptar condiciones");
    }

    if (errores.length > 0) {
        alert(
            "Los siguientes campos no son válidos:\n\n- " +
            errores.join("\n- ")
        );
    } else {
        alert("Formulario correcto");
    }
});