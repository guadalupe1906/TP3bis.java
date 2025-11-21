const prompt = require("prompt-sync")();
const fs = require("fs");


// LECTURA DEL ARCHIVO JSON 

let tareas = [];

try {
    const data = fs.readFileSync("tasks.json", "utf8");
    const tareasCargadas = JSON.parse(data);

    // Validación básica de campos obligatorios
    tareas = tareasCargadas.filter(t => t.titulo && t.creacion);

    console.log(`Se cargaron ${tareas.length} tareas desde el archivo.`);
} catch (error) {
    console.log("No se pudo leer tasks.json. Se usará la lista por defecto.");
    
    // Tus tareas originales
    tareas = [
        { titulo: "Aprender Html", descripcion: "Estudiar las bases de HTML para crear páginas web", estado: "pendiente", dificultad: "+--", vencimiento: "2025-12-31", creacion: "2024-01-01", ultimaEdicion: null },
        { titulo: "Aprender Css", descripcion: "Aprender a dar estilo a las páginas web", estado: "terminada", dificultad: "++-", vencimiento: "2027-04-15", creacion: "2024-02-10", ultimaEdicion: null },
        { titulo: "Aprender JavaScript", descripcion: "Practicar la lógica de programación con JS", estado: "pendiente", dificultad: "+--", vencimiento: "2025-11-18", creacion: "2024-03-05", ultimaEdicion: null },
        { titulo: "Aprender React", descripcion: "Aprender a crear interfaces dinámicas con React", estado: "pendiente", dificultad: "++-", vencimiento: "2025-12-31", creacion: "2024-04-20", ultimaEdicion: null },
        { titulo: "Revisar el Roadmap", descripcion: "Verificar el progreso y los siguientes pasos", estado: "terminada", dificultad: "---", vencimiento: "2024-12-31", creacion: "2024-05-15", ultimaEdicion: null }
    ];


}


// FUNCIÓN PARA GUARDAR EN EL ARCHIVO JSON

function guardarArchivo() {
    try {
        fs.writeFileSync("tasks.json", JSON.stringify(tareas, null, 2));
        console.log("Archivo guardado correctamente.");
    } catch (error) {
        console.log("Error al guardar el archivo.");
    }
}


// MENÚ PRINCIPAL

let eleccion;

do {
    console.log("\nHola, que deseas realizar?");
    console.log("[1] Ver mis tareas");
    console.log("[2] Buscar una tarea");
    console.log("[3] Agregar una tarea");
    console.log("[4] Guardar archivo");
    console.log("[0] Salir");
    eleccion = prompt("Selecciona una opción: ");

    // [1] VER TAREAS
 
    if (eleccion === "1") {
        console.log("Que tarea deseas ver?");
        console.log("[1] Todas");
        console.log("[2] Pendientes");
        console.log("[3] Terminadas");
        console.log("[0] Volver");

        let verTarea = prompt("Selecciona una opción: ");

        let filtradas = [];

        if (verTarea === "1") filtradas = tareas;
        else if (verTarea === "2") filtradas = tareas.filter(t => t.estado === "pendiente");
        else if (verTarea === "3") filtradas = tareas.filter(t => t.estado === "terminada");

        if (filtradas.length > 0) {
            filtradas.forEach((t, i) => console.log(`[${i + 1}] ${t.titulo}`));

            let tareaElegida = prompt("Elige el número de la tarea: ");
            let pos = parseInt(tareaElegida) - 1;

            if (pos >= 0 && pos < filtradas.length) {
                let tarea = filtradas[pos];
                console.log("\n DETALLES DE LA TAREA"); 
                console.log(`Título: ${tarea.titulo}`);
                console.log(`Descripción: ${tarea.descripcion}`);
                console.log(`Estado: ${tarea.estado}`);
                console.log(`Dificultad: ${tarea.dificultad}`);
                console.log(`Vencimiento: ${tarea.vencimiento}`);
                console.log(`Creación: ${tarea.creacion}`);
                console.log(`Última edición: ${tarea.ultimaEdicion}`);

                let editar = prompt("Presiona E para editar, M para volver: ");
                if (editar.toLowerCase() === "e") {
                    tarea.descripcion = prompt("Nueva descripción: ");

                    let nuevoEstado = prompt("Nuevo estado (p/t/c/x): ");
                    if (nuevoEstado === "p") tarea.estado = "pendiente";
                    if (nuevoEstado === "t") tarea.estado = "terminada";
                    if (nuevoEstado === "c") tarea.estado = "en curso";
                    if (nuevoEstado === "x") tarea.estado = "cancelada";

                    let dificultad = prompt("Nueva dificultad (1,2,3): ");
                    if (dificultad === "1") tarea.dificultad = "+--";
                    if (dificultad === "2") tarea.dificultad = "++-";
                    if (dificultad === "3") tarea.dificultad = "---";

                    tarea.vencimiento = prompt("Nuevo vencimiento (YYYY-MM-DD): ");

                    // Campo agregado por consigna:
                    tarea.ultimaEdicion = new Date().toISOString().split("T")[0];

                    console.log("Tarea actualizada.");
                }
            }
        }

    }

    // [2] BUSCAR TAREA
 
    else if (eleccion === "2") {
        let buscar = prompt("Palabra clave del título: ").toLowerCase();
        let resultados = tareas.filter(t => t.titulo.toLowerCase().includes(buscar));

        if (resultados.length > 0) {
            resultados.forEach((t, i) => console.log(`[${i + 1}] ${t.titulo}`));
        } else {
            console.log("No se encontraron tareas.");
        }
    }
    // [3] AGREGAR TAREA
  
    else if (eleccion === "3") {
        let titulo = prompt("Título: ");
        let descripcion = prompt("Descripción: ");

        let estado = prompt("Estado (p(pendiente)/t(terminada)/c(en curso)/x(cancelada)): ");
        if (estado === "p") estado = "pendiente";
        if (estado === "t") estado = "terminada";
        if (estado === "c") estado = "en curso";
        if (estado === "x") estado = "cancelada";

        let dificultad = prompt("Dificultad (1,2,3): ");
        if (dificultad === "1") dificultad = "+--";
        if (dificultad === "2") dificultad = "++-";
        if (dificultad === "3") dificultad = "---";

        let vencimiento = prompt("Vencimiento (YYYY-MM-DD): ");

        tareas.push({
            titulo,
            descripcion: descripcion || null,
            estado,
            dificultad,
            vencimiento: vencimiento || null,
            creacion: new Date().toISOString().split("T")[0],
            ultimaEdicion: null
        });
    // Agregado para guardar automáticamente al crear una tarea
        const fs = require("fs");
      fs.writeFileSync("tasks.json", JSON.stringify(tareas, null, 2));
        console.log("Cambios guardados en tasks.json");

    }

  
    // [4] GUARDAR

    else if (eleccion === "4") {
        guardarArchivo();
    }

} while (eleccion !== "0");

console.log("Gracias por usar el gestor de tareas! adiós.");
