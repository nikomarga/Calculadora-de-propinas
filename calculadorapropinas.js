function calcular() {
    let total = parseFloat(document.getElementById("total").value);
    let porcentaje = document.querySelector('input[name="porcentaje"]:checked').value;
    let personas = parseInt(document.getElementById("personas").value);

    if (!total || !porcentaje || !personas) {
        document.getElementById("resultado").innerText = "Completa todos los campos 😅";
        return;
    }

    let propina = total * porcentaje / 100;
    let totalFinal = total + propina;
    let porPersona = propina / personas;

    document.getElementById("resultadoPersona").innerText =
        ` $${propina.toFixed(2)} `;

    document.getElementById("resultadoTotal").innerText =
        `$${porPersona.toFixed(2)}`;
}

function restaurar() {
    document.getElementById("total").value = "";

    let radios = document.querySelectorAll('input[name="porcentaje"]');
    radios.forEach(radio => radio.checked = false);

    document.getElementById("personas").value = "";

    document.getElementById("resultadoPersona").innerText = "";

    document.getElementById("resultadoTotal").innerText = "";

}