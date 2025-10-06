// app.js
// Autor: Cristian Camilo Lara Montero
// Fecha: 2024-06-20  => Reciclado para login ejercicio 10/06/2025
// Descripción: Interfaz principal, visualización de datos de aprendices.

import cargarFichas from "./fichasADSO.js";
import cargarAprendices from "./aprendicesFicha.js";
import { cargarDatos } from "./aprendicesFicha.js";

document.addEventListener('DOMContentLoaded', () => {
    validarLogin();
    inicializarEventos(); // Se recomienda asegurar cargar toda la logica de inicio despues de la totalidad del contenido
    cargarFichas();
});

// Función para validar si el usuario ha iniciado sesión
function validarLogin() {
    if (sessionStorage.getItem('loggedIn') !== 'true' || sessionStorage.getItem('usuario') === null) {
        Swal.fire({
            title: "Acceso denegado",
            text: "Debes iniciar sesión mediante un usuario y contraseña.",
            icon: "error",
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
        }).then(() => {
            window.location.href = "index.html";
        });
    } else {
        document.querySelector('#usuarioActivo').textContent = sessionStorage.getItem('usuario');
        document.querySelector('.container').style.display = 'block';
    }
}

// Función para inicializar eventos
function inicializarEventos() {
    // Evento para el botón de Salir
    document.querySelector('#BtnSalir').addEventListener('click', () => {
        sessionStorage.clear();
        localStorage.clear();
        Swal.fire({
            title: "Sesión cerrada",
            text: "Has cerrado sesión exitosamente",
            icon: "info",
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            window.location.href = "index.html";
        });
    });

    // Cambio de ficha
    document.querySelector('#fichaSelect').addEventListener('change', (event) => {
        const fichaSeleccionada = event.target.value;
        
        if (fichaSeleccionada) {
            if (fichaSeleccionada!==""){document.querySelector('#oculto').style.display = 'block'; cargarAprendices(fichaSeleccionada)}
            //cargarAprendices(fichaSeleccionada);
        } else {
            document.querySelector('#oculto').style.display = 'none';
            document.querySelector("#info-aprendiz").style.display = 'none';
            document.querySelector("#tablaAprendices").innerHTML = "";
        }
    });

    document.querySelector('#aprendizSelect').addEventListener('change', (event) => {
        const documento = event.target.value;
        const selectFicha = parseInt(document.querySelector('#fichaSelect').value);
        if (documento) {
            document.querySelector("#info-aprendiz").style.display = 'block';
            cargarDatos(documento, selectFicha);
        } else {
            document.querySelector("#info-aprendiz").style.display = 'none';
            document.querySelector("#tablaAprendices").innerHTML = "";
        }
    });
}

