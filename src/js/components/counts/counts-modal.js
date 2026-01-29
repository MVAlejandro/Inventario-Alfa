import supabase from '../../supabase/supabase-client.js'
// Servicios Supabase
import { updateCount, deleteCount } from '../../services/counts-service.js'; 
import { renderCountsTable } from './counts-table.js'; 
// Utilidades
import { textValidate, amountValidate, inputValidate } from '../../utils/form-validations.js';

// Función para cargar datos en el modal
export async function renderCountsEditModal(conteo) {
    // Insertar valores en los inputs
    document.getElementById('edit-id-count').value = conteo.id_conteo;
    document.getElementById('edit-date').value = conteo.fecha_conteo;
    document.getElementById('edit-code').value = conteo.codigo;
    document.getElementById('edit-store').value = conteo.almacen;
    document.getElementById('edit-amount').value = conteo.stock_real;
    document.getElementById('edit-observations').value = conteo.observaciones;
}

// Función para guardar cambios
document.getElementById('btn-edit-entry').addEventListener('click', async function() {
    const form = document.getElementById('count-edit-form');
    // Referencias para validación
    const cantidadIn = document.getElementById('edit-amount');
    const observacionesIn = document.getElementById('edit-observations');

    const cantidadError = document.getElementById('error-editAmount');
    const observacionesError = document.getElementById('error-editObservations');

    // Validaciones
    amountValidate(cantidadIn, cantidadError)
    textValidate(observacionesIn, observacionesError)

    const campos = document.querySelectorAll('input')
    if (!inputValidate(campos)) {
        Swal.fire({
            title: 'Atención',
            text: 'Corrige los errores antes de guardar.',
            icon: 'warning',
            confirmButtonText: 'OK'
        });
        return
    }

    const id_conteo = document.getElementById('edit-id-count').value;
    const updatedData = {
        stock_real: cantidadIn.value,
        observaciones: observacionesIn.value
    };

    try {
        await updateCount(id_conteo, updatedData);

        form.querySelectorAll('.is-valid, .is-invalid').forEach(e => {
            e.classList.remove('is-valid', 'is-invalid');
        });

        // Cerrar el modal y mostrar alerta
        bootstrap.Modal.getInstance(document.getElementById('edit-modal')).hide();
        Swal.fire({
            title: 'Conteo actualizado correctamente.',
            icon: 'success',
            confirmButtonText: 'OK'
        });

        // Recarga la tabla con los datos actualizados
        await renderCountsTable();
    } catch (err) {
        console.error('Error al actualizar conteo:', err);
        Swal.fire({
            title: 'Oops...',
            text: 'Ocurrió un error al actualizar el conteo.',
            icon: 'error',
            confirmButtonText: 'OK'
        });
    }
});

// Eliminar entrada al dar click en el botón del modal
document.getElementById('btn-delete-entry').addEventListener('click', async () => {
    const idCount = document.getElementById('delete-id-count').value;
    await deleteCount(idCount);

    // Cerrar el modal y mostrar alerta
    bootstrap.Modal.getInstance(document.getElementById('delete-modal')).hide();
    Swal.fire({
        title: 'Conteo eliminado correctamente.',
        icon: 'success',
        confirmButtonText: 'OK'
    });

    // Recarga la tabla con los datos actualizados
    await renderCountsTable();
});