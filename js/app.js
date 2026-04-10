let numeroCertificado =
    localStorage.getItem("numeroCertificado");

if (numeroCertificado === null) {

    numeroCertificado = 1;

} else {

    numeroCertificado++;

}

localStorage.setItem(
    "numeroCertificado",
    numeroCertificado
);

document.getElementById(
    "numeroCertificado"
).textContent =
    numeroCertificado;

let inputNombre =
    document.getElementById("inputNombre");

let inputCurso =
    document.getElementById("inputCurso");

let inputFecha =
    document.getElementById("inputFecha");

let nombre =
    document.getElementById("nombre");

let curso =
    document.getElementById("curso");

let fecha =
    document.getElementById("fecha");


inputNombre.addEventListener(
    "input",
    () => {

        nombre.innerText =
            inputNombre.value;

    }
);


inputCurso.addEventListener(
    "input",
    () => {

        curso.innerText =
            inputCurso.value;

    }
);


inputFecha.addEventListener(
    "input",
    () => {

        fecha.innerText =
            inputFecha.value;

    }
);


function imprimirCertificado() {

    window.print();

}
function imprimirCertificado() {
    window.print();
}

let btnPDF = document.getElementById("btnPDF");

function validarFormulario() {

    if (
        inputNombre.value.trim() !== "" &&
        inputCurso.value.trim() !== "" &&
        inputFecha.value !== ""
    ) {
        btnPDF.disabled = false;
        btnPDF.style.opacity = "1";
    } else {
        btnPDF.disabled = true;
        btnPDF.style.opacity = "0.5";
    }
}

inputNombre.addEventListener("input", validarFormulario);
inputCurso.addEventListener("input", validarFormulario);
inputFecha.addEventListener("input", validarFormulario);

// GUARDAR
inputNombre.addEventListener("input", () => {
    localStorage.setItem("nombre", inputNombre.value);
});

inputCurso.addEventListener("input", () => {
    localStorage.setItem("curso", inputCurso.value);
});

inputFecha.addEventListener("input", () => {
    localStorage.setItem("fecha", inputFecha.value);
});

// CARGAR
window.addEventListener("load", () => {

    let nombreGuardado = localStorage.getItem("nombre");
    let cursoGuardado = localStorage.getItem("curso");
    let fechaGuardada = localStorage.getItem("fecha");

    if (nombreGuardado) {
        inputNombre.value = nombreGuardado;
        nombre.innerText = nombreGuardado;
    }

    if (cursoGuardado) {
        inputCurso.value = cursoGuardado;
        curso.innerText = cursoGuardado;
    }

    if (fechaGuardada) {
        inputFecha.value = fechaGuardada;
        fecha.innerText = fechaGuardada;
    }

    validarFormulario();
});