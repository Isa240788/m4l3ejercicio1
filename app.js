/* =========================
   VARIABLES GENERALES
   ========================= */

// Suma de los promedios de todos los alumnos
let sumaPromedios = 0;

// Contador de alumnos ingresados
let contador = 0;

// Cantidad total de alumnos
let cantidad = 0;


/* =========================
   BOTÓN INGRESAR NOTAS
   ========================= */
document.getElementById("btnIngresar").onclick = function () {

    // Si es el primer alumno, se obtiene la cantidad total
    if (contador === 0) {
        cantidad = parseInt(document.getElementById("cantidad").value);

        // Validación de cantidad de alumnos
        if (isNaN(cantidad) || cantidad <= 0) {
            alert("Ingrese una cantidad válida de alumnos");
            return;
        }
    }

    // Obtener las notas desde los inputs
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);

    // Validación de notas entre 1.0 y 7.0
    if (
        isNaN(nota1) || isNaN(nota2) || isNaN(nota3) ||
        nota1 < 1 || nota1 > 7 ||
        nota2 < 1 || nota2 > 7 ||
        nota3 < 1 || nota3 > 7
    ) {
        alert("Las notas deben estar entre 1.0 y 7.0");
        return;
    }

    // Cálculo del promedio ponderado del alumno
    let promedioAlumno =
        (nota1 * 0.25) +
        (nota2 * 0.35) +
        (nota3 * 0.40);

    // Acumula el promedio del alumno
    sumaPromedios = sumaPromedios + promedioAlumno;

    // Aumenta el contador de alumnos
    contador++;

    // Muestra el detalle del alumno ingresado
    document.getElementById("detalleAlumnos").innerHTML +=
        "<p>Alumno " + contador +
        " → Notas: " + nota1 + ", " + nota2 + ", " + nota3 +
        " | Promedio: " + promedioAlumno.toFixed(2) + "</p>";

    // Limpia los campos de notas para el siguiente alumno
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";

    // Si ya se ingresaron todos los alumnos
    if (contador === cantidad) {

        // Deshabilita el botón de ingreso de notas
        document.getElementById("btnIngresar").disabled = true;

        // Habilita el botón para calcular el promedio del curso
        document.getElementById("btnPromedio").disabled = false;
    }
};


/* =========================
   BOTÓN PROMEDIO DEL CURSO
   ========================= */
document.getElementById("btnPromedio").onclick = function () {

    // Cálculo del promedio final del curso
    let promedioCurso = sumaPromedios / cantidad;

    // Mostrar resultado final
    document.getElementById("resultado").innerHTML =
        "El promedio del curso es: " + promedioCurso.toFixed(2);
};
