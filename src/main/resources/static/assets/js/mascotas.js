const API_URL = '/mascotas/api/mascotas';
let idMascotaAEliminar = null;

// Instancias globales para los modales de Bootstrap
let modalAgregar, modalActualizar, modalEliminar;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar modales de Bootstrap de forma manual y segura
    modalAgregar = new bootstrap.Modal(document.getElementById('modalAgregar'));
    modalActualizar = new bootstrap.Modal(document.getElementById('modalActualizar'));
    modalEliminar = new bootstrap.Modal(document.getElementById('modalEliminar'));

    // 2. Cargar el listado inicial de la BD
    cargarMascotas();

    // 3. Asignar clic manual al botón "Nueva" para evitar intercepciones
    const btnNueva = document.getElementById('btnAbrirAgregar');
    if (btnNueva) {
        btnNueva.addEventListener('click', () => {
            modalAgregar.show();
        });
    }

    // 4. Formulario Agregar: Captura el Submit
    document.getElementById('formAgregarMascota').addEventListener('submit', (e) => {
        e.preventDefault();
        const nuevaMascota = {
            nombre: document.getElementById('addNombre').value,
            edad: parseInt(document.getElementById('addEdad').value),
            raza: document.getElementById('addRaza').value,
            observaciones: document.getElementById('addObservaciones').value
        };

        fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevaMascota)
        })
        .then(res => res.json())
        .then(() => {
            modalAgregar.hide();
            document.getElementById('formAgregarMascota').reset();
            cargarMascotas();
        })
        .catch(err => console.error("Error al guardar mascota:", err));
    });

    // 5. Formulario Actualizar: Captura el Submit
    document.getElementById('formActualizarMascota').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('editId').value;
        const mascotaActualizada = {
            nombre: document.getElementById('editNombre').value,
            edad: parseInt(document.getElementById('editEdad').value),
            raza: document.getElementById('editRaza').value,
            observaciones: document.getElementById('editObservaciones').value
        };

        fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(mascotaActualizada)
        })
        .then(res => res.json())
        .then(() => {
            modalActualizar.hide();
            cargarMascotas();
        })
        .catch(err => console.error("Error al actualizar mascota:", err));
    });

    // 6. Botón Confirmar Eliminación dentro del modal
    document.getElementById('btnConfirmarEliminar').addEventListener('click', () => {
        if (idMascotaAEliminar) {
            fetch(`${API_URL}/${idMascotaAEliminar}`, { method: 'DELETE' })
            .then(() => {
                modalEliminar.hide();
                cargarMascotas();
            })
            .catch(err => console.error("Error al eliminar mascota:", err));
        }
    });
});

// =========================================================================
// FUNCIONES GLOBALES (VINCULADAS POR JAVASCRIPT DIRECTO)
// =========================================================================

function cargarMascotas() {
    fetch(API_URL)
        .then(res => res.json())
        .then(mascotas => {
            const tbody = document.getElementById('tablaMascotasBody');
            tbody.innerHTML = '';

            if (mascotas.length === 0) {
                tbody.innerHTML = `<tr><td colspan="3" class="text-center text-muted py-3">No hay registros de mascotas.</td></tr>`;
                return;
            }

            mascotas.forEach(mascota => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="ps-3 fw-medium">${mascota.nombre}</td>
                    <td class="text-center">${mascota.edad}</td>
                    <td class="text-center">
                        <div class="d-flex justify-content-center gap-2">
                            <button class="btn btn-primary btn-sm px-3 btn-editar" data-id="${mascota.id}">
                                <i class="bi bi-pencil-fill"></i>
                            </button>
                            <button class="btn btn-danger btn-sm px-3 btn-eliminar" data-id="${mascota.id}" data-nombre="${mascota.nombre}">
                                <i class="bi bi-trash-fill"></i>
                            </button>
                        </div>
                    </td>
                `;

                // Asignar los eventos manuales directamente a los elementos de la fila generada
                tr.querySelector('.btn-editar').addEventListener('click', function() {
                    abrirModificar(this.getAttribute('data-id'));
                });

                tr.querySelector('.btn-eliminar').addEventListener('click', function() {
                    prepararEliminar(this.getAttribute('data-id'), this.getAttribute('data-nombre'));
                });

                tbody.appendChild(tr);
            });
        })
        .catch(err => {
            console.error("Error cargando mascotas:", err);
            document.getElementById('tablaMascotasBody').innerHTML = `<tr><td colspan="3" class="text-center text-danger py-3">Error al conectar con el servidor.</td></tr>`;
        });
}

function abrirModificar(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(mascota => {
            document.getElementById('editId').value = mascota.id;
            document.getElementById('editNombre').value = mascota.nombre;
            document.getElementById('editEdad').value = mascota.edad;
            document.getElementById('editRaza').value = mascota.raza || 'Gran Perro';
            document.getElementById('editObservaciones').value = mascota.observaciones || '';
            modalActualizar.show();
        })
        .catch(err => console.error("Error al obtener mascota:", err));
}

function prepararEliminar(id, nombre) {
    idMascotaAEliminar = id;
    document.getElementById('textoConfirmacionEliminar').innerText = `¿Está seguro de eliminar la mascota ${nombre}?`;
    modalEliminar.show();
}