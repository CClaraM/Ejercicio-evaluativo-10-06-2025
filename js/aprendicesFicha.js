// Cargo de aprendices desde API
export default async function cargarAprendices(codigoFicha) {
    try {
        //Consulta api fichas
        const respuestafichas = await fetch('https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/JUICIOS_ADSO.json');
        const datafichas = await respuestafichas.json();
        //console.log("Total fichas: ", datafichas.fichas.length);
        
        //console.log("codigo ficha: ",codigoFicha);
        let urlFicha=""

        datafichas.fichas.forEach(current =>{
            if (current.codigo === parseInt(codigoFicha)) {
                urlFicha = current.url;
            }
        })

        //console.log("my url: ",urlFicha);
        
        //Consulta api de aprendices
        const respuesta = await fetch(urlFicha);
        const data = await respuesta.json();
        //console.log("Total Aprendices: ", data.length);
        //console.log(data);

        const select = document.querySelector('#aprendizSelect');
        select.innerHTML = '<option value="">Seleccione un documento</option>';

        // toco usar un Set para evitar repetidos
        const documentoUnico = new Set();

        data.forEach(aprendiz => {
            const documento = String(aprendiz['Número de Documento']).trim();
           if (!documentoUnico.has(documento)) {
                documentoUnico.add(documento);
                const opcion = document.createElement('option');
                opcion.value = documento;
                opcion.textContent = `${documento} - ${aprendiz.Nombre} ${aprendiz.Apellidos}`;
                select.appendChild(opcion);
            }
        });
        
    } catch (error) {
        console.error('Error al cargar los Aprendices:', error);
        Swal.fire({
            title: "Error",
            text: "No se pudieron cargar los Aprendices",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
}

export async function cargarDatos(documento, selectFicha) {
    try {
        const respuestafichas = await fetch('https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/JUICIOS_ADSO.json');
        const datafichas = await respuestafichas.json();
        //console.log("Total fichas: ", datafichas.fichas.length);
        
        //console.log("codigo ficha: ",codigoFicha);
        let urlFicha=""

        datafichas.fichas.forEach(current =>{
            if (current.codigo === parseInt(selectFicha)) {
                urlFicha = current.url;
            }
        })

        const respuesta = await fetch(urlFicha);
        const data = await respuesta.json();

        console.log("Filtrando ",data.length, " aprendices");

        const lista = data.filter((a) => String(a['Número de Documento']).trim() === documento);
        //console.log("Tamanio de la lista es ",lista.length);
        //console.log(lista);

        // Graficar sobre etiquetas
        document.querySelector("#doc_aprendiz").textContent= lista[0]['Número de Documento'];
        document.querySelector("#nombres_aprendiz").textContent= lista[0].Nombre;
        document.querySelector("#apellidos_aprendiz").textContent= lista[0].Apellidos;
        document.querySelector("#estado_aprendiz").textContent= lista[0].Estado;

        // Contador de juicios evaluados
        let evaluado=0
        let noEvaluado=0

        const tbody = document.querySelector("#tablaAprendices");
        tbody.innerHTML = "";

        lista.forEach(aprendiz => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${aprendiz.Competencia}</td>
                <td>${aprendiz['Resultado de Aprendizaje']}</td>
                <td>${aprendiz['Juicio de Evaluación']}</td>
                <td> - - </td>
                <td>${aprendiz['Funcionario que registro el juicio evaluativo']}</td>
            `

            // Resaltar si estado = Retiro Voluntario
            if (aprendiz['Juicio de Evaluación'] === "POR EVALUAR") {
                fila.classList.add("table-danger");
                noEvaluado+=1;
            } else {evaluado+=1}

            tbody.appendChild(fila);
        });

        document.querySelector("#juicios_evaluados").textContent= evaluado;
        document.querySelector("#juicios_por_evaluar").textContent= noEvaluado;

    } catch (error) {
        console.error('Error al cargar los Resultados:', error);
        Swal.fire({
            title: "Error",
            text: "No se pudieron cargar los Resultados",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
}