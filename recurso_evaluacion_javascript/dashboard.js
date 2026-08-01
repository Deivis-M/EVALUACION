/* ==========================================================================
   RECURSO PARA ESTUDIANTES - EVALUACIÓN JAVASCRIPT
   Dashboard de Torneos Gamer
   ========================================================================== */

// Actividad 3. Declarar el arreglo (10 puntos)
// Declarar un arreglo global vacío llamado torneos.
// Cada elemento deberá ser un objeto con las propiedades:
// nombre, categoria, participantes, valorInscripcion, email y recaudacion.
let torneos = [];

/**
 * Actividad 4. Registrar y validar un torneo (30 puntos)
    
 * 12. Crear la función registrarTorneo() sin parámetros.
 */
function registrarTorneo() {
    // 13. Obtener los valores de todos los campos con document.getElementById()
    let nombreTonero = document.getElementById("txtTorneo").value
    let categoria = document.getElementById("txtCategoria").value
    let participantes = document.getElementById("txtParticipantes").value
    let valorInscripcion= document.getElementById("txtValorInscripcion").value
    let email=document.getElementById("txtEmail").value
    // 14. Validar que el nombre tenga al menos 4 caracteres
    if (nombreTonero.length > 4 ){
        nombreTonero
    }
    else {
        nombreTonero=false
    }
    // 15. Validar que se haya seleccionado una categoría
    if (categoria == "Lucha" || categoria == "lucha"||
        categoria == "Estrategia" || categoria == "estrategia"||
        categoria == "Arcade" || categoria == "arcade"||
        categoria == "Deportes" || categoria == "desportes"||
        categoria == "Aventura" || categoria == "aventura" ){
        nombreTonero
        }
    else {
        categoria=false
    }
    // 16. Validar que los participantes sean un entero entre 1 y 100
    if (participantes>0 && participantes <100 && participantes && participantes == parseInt(participantes)){
        participantes
    }
    else {
        participantes=false
    }

    // 17. Validar que el valor de inscripción sea mayor que 0
    if (valorInscripcion > "0"){
        valorInscripcion
    }
    else {
        return  valorInscripcion=false
    }
    // 18. Validar que el email no esté vacío. No se requiere validación avanzada de formato.
    if (email.length > 0 ){
        email
    }
    else {
        email = false
    }
    // Si alguna validación falla, mostrar mensajes de error y detener la ejecución
    if (nombreTonero == false || categoria == false || participantes == false ||valorInscripcion== false ||email == false){
        alert ("Algun dato esta incorrecto verificar los datos")
        return 
    }
    // 19. Calcular la recaudación estimada con: participantes × valor de inscripción
    let recaudacion = participantes * valorInscripcion
    // 20. Crear el objeto nuevoTorneo con los datos obtenidos

     let nuevoTorneo = {}  
    nuevoTorneo.nombre = nombreTonero;
    nuevoTorneo.categoria = categoria;
    nuevoTorneo.participantes = participantes;
    nuevoTorneo.valorInscripcion = valorInscripcion;
    nuevoTorneo.email = email;
    nuevoTorneo.recaudacion = recaudacion;
    

    // 21. Agregar el objeto al arreglo con push()
    torneos.push(nuevoTorneo);
    // 22. Llamar a mostrarTorneos() y limpiarFormulario()
    mostrarTorneos()
    limpiarFormulario()
    // 23. Mostrar un mensaje de registro exitoso
    alert ("Registro exitoso")
}

/**
 * Actividad 5. Mostrar los torneos (15 puntos)
 * 24. Crear la función mostrarTorneos() sin parámetros.
 */
function mostrarTorneos() {
    // 25. Crear una variable vacía para concatenar el HTML
    let tabla = document.getElementById("tablaDatos")
    let elementosTabla = ""
    let datostorneo 
    // 26. Recorrer el arreglo torneos utilizando obligatoriamente un ciclo for
    for ( let i = 0 ; i<torneos.length ; i ++)

    // 27. En cada vuelta, obtener el objeto actual y construir una fila de la tabla (<tr>...</tr>)
        datostorneo = torneos[i];
    // 28. Mostrar todos los datos y la recaudación calculada
    elementosTabla += "<td>"+datostorneo.nombre+"</td>"
    elementosTabla += "<td>"+datostorneo.categoria+"</td>"
    elementosTabla += "<td>"+datostorneo.participantes+"</td>"
    elementosTabla += "<td>"+datostorneo.valorInscripcion+"</td>"
    elementosTabla += "<td>"+datostorneo.email+"</td>"
    elementosTabla += "<td>"+datostorneo.recaudacion+"</td>"
    // 29. Insertar el HTML final en el cuerpo de la tabla sin duplicar filas (usando innerHTML)
    tabla.innerHTML = elementosTabla;
}

/**
 * Actividad 6. Limpiar el formulario (5 puntos)
 * 30. Crear la función limpiarFormulario().
 */
function limpiarFormulario() {
    let nombreTonero = document.getElementById("txtTorneo").value = ""
    let categoria = document.getElementById("txtCategoria").value = ""
    let participantes = document.getElementById("txtParticipantes").value = ""
    let valorInscripcion= document.getElementById("txtValorInscripcion").value = ""
    let email=document.getElementById("txtEmail").value = ""
    // 31. Vaciar los campos del formulario, restablecer la categoría y limpiar los mensajes de error
}
