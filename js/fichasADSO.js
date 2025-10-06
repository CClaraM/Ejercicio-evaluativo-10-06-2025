// Cargo de fichas desde API
export default async function cargarFichas() {
    try {
        const respuesta = await fetch('https://raw.githubusercontent.com/CesarMCuellarCha/apis/refs/heads/main/JUICIOS_ADSO.json');
        const data = await respuesta.json();

        const select = document.querySelector('#fichaSelect');
        select.innerHTML = '<option value="">Seleccione una ficha</option>';

        // toco usar un Set para evitar repetidos
        const fichasUnicas= new Set();

        data.fichas.forEach(ficha => {
            const fichaCodigo = String(ficha.codigo).trim();
            if (!fichasUnicas.has(fichaCodigo)) {
                fichasUnicas.add(fichaCodigo);
                const opcion = document.createElement('option');
                opcion.value = fichaCodigo;
                opcion.textContent = `${fichaCodigo}`;
                select.appendChild(opcion);
            }
        });
    } catch (error) {
        Swal.fire({
            title: "Error",
            text: "No se pudieron cargar las fichas",
            icon: "error",
            timer: 2000,
            showConfirmButton: false
        });
    }
}