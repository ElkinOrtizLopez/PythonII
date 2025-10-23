let modoEditarCelular = false;
let idEditarCelular = null;
let modoEditarCliente = false;
let idEditarCliente = null;
let modoEditarProveedor = false;
let idEditarProveedor = null;

window.onload = function () {
    // Cargar datos al iniciar
    cargarCelulares();
    cargarClientes();
    cargarProveedores();

    // Event Listeners para formularios
    document.getElementById('form-celular').addEventListener('submit', function (e) {
        e.preventDefault();
        manejarSubmitCelular();
    });

    document.getElementById('form-cliente').addEventListener('submit', function (e) {
        e.preventDefault();
        manejarSubmitCliente();
    });

    document.getElementById('form-proveedor').addEventListener('submit', function (e) {
        e.preventDefault();
        manejarSubmitProveedor();
    });
};

/* -------------------------------------------------------------------------- */
/* CELULARES                                */
/* -------------------------------------------------------------------------- */

function cargarCelulares() {
    fetch('/celulares')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-celulares');
            lista.innerHTML = '';

            data.forEach(celular => {
                const item = document.createElement('li');
                item.textContent = `ID: ${celular.id} - Marca: ${celular.marca} - Referencia: ${celular.referencia}`;

                // Botones
                const btnEliminar = crearBoton('Eliminar', '10px', () => eliminarCelular(celular.id));
                const btnEditar = crearBoton('Editar', '5px', () => prepararEdicionCelular(celular));

                item.appendChild(btnEliminar);
                item.appendChild(btnEditar);
                lista.appendChild(item);
            });
        })
        .catch(error => console.error('Error al cargar celulares:', error));
}

function manejarSubmitCelular() {
    const id = document.getElementById('celular-id').value;
    const marca = document.getElementById('celular-marca').value;
    const referencia = document.getElementById('celular-referencia').value;
    const metodo = modoEditarCelular ? 'PUT' : 'POST';
    const url = modoEditarCelular ? `/celulares/${idEditarCelular}` : '/celulares';
    const cuerpo = { id, marca, referencia };

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo)
    })
    .then(response => {
        if (!response.ok) throw new Error(`Error al ${modoEditarCelular ? 'actualizar' : 'agregar'} celular`);
        return response.json();
    })
    .then(() => {
        resetFormulario('celular');
        cargarCelulares();
    })
    .catch(error => console.error(`Error en la operación de celular:`, error));
}

function eliminarCelular(id) {
    if (!confirm(`¿Eliminar celular con ID ${id}?`)) return;

    fetch(`/celulares/${id}`, { method: 'DELETE' })
        .then(response => {
            if (!response.ok) throw new Error("Error al eliminar celular");
            cargarCelulares();
        })
        .catch(error => console.error('Error al eliminar celular:', error));
}

function prepararEdicionCelular(celular) {
    document.getElementById('celular-id').value = celular.id;
    document.getElementById('celular-marca').value = celular.marca;
    document.getElementById('celular-referencia').value = celular.referencia;

    modoEditarCelular = true;
    idEditarCelular = celular.id;
    document.getElementById('btn-submit-celular').textContent = "Actualizar Celular";
}

/* -------------------------------------------------------------------------- */
/* CLIENTES                                 */
/* -------------------------------------------------------------------------- */

function cargarClientes() {
    fetch('/clientes')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-clientes');
            lista.innerHTML = '';

            data.forEach(cliente => {
                const item = document.createElement('li');
                item.textContent = `ID: ${cliente.id} - Nombre: ${cliente.nombre} - Dirección: ${cliente.direccion} - Celular: ${cliente.celular}`;

                // Botones
                const btnEliminar = crearBoton('Eliminar', '10px', () => eliminarCliente(cliente.id));
                const btnEditar = crearBoton('Editar', '5px', () => prepararEdicionCliente(cliente));

                item.appendChild(btnEliminar);
                item.appendChild(btnEditar);
                lista.appendChild(item);
            });
        })
        .catch(error => console.error('Error al cargar clientes:', error));
}

function manejarSubmitCliente() {
    const id = document.getElementById('cliente-id').value;
    const nombre = document.getElementById('cliente-nombre').value;
    const direccion = document.getElementById('cliente-direccion').value;
    const celular = parseInt(document.getElementById('cliente-celular').value);

    const metodo = modoEditarCliente ? 'PUT' : 'POST';
    const url = modoEditarCliente ? `/clientes/${idEditarCliente}` : '/clientes';
    const cuerpo = { id, nombre, direccion, celular };

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo)
    })
    .then(response => {
        if (!response.ok) throw new Error(`Error al ${modoEditarCliente ? 'actualizar' : 'agregar'} cliente`);
        return response.json();
    })
    .then(() => {
        resetFormulario('cliente');
        cargarClientes();
    })
    .catch(error => console.error(`Error en la operación de cliente:`, error));
}

function eliminarCliente(id) {
    if (!confirm(`¿Eliminar cliente con ID ${id}?`)) return;

    fetch(`/clientes/${id}`, { method: 'DELETE' })
        .then(response => {
            if (!response.ok) throw new Error("Error al eliminar cliente");
            cargarClientes();
        })
        .catch(error => console.error('Error al eliminar cliente:', error));
}

function prepararEdicionCliente(cliente) {
    document.getElementById('cliente-id').value = cliente.id;
    document.getElementById('cliente-nombre').value = cliente.nombre;
    document.getElementById('cliente-direccion').value = cliente.direccion;
    document.getElementById('cliente-celular').value = cliente.celular;

    modoEditarCliente = true;
    idEditarCliente = cliente.id;
    document.getElementById('btn-submit-cliente').textContent = "Actualizar Cliente";
}

/* -------------------------------------------------------------------------- */
/* PROVEEDORES                               */
/* -------------------------------------------------------------------------- */

function cargarProveedores() {
    fetch('/proveedores')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-proveedores');
            lista.innerHTML = '';

            data.forEach(proveedor => {
                const activoTexto = proveedor.activo ? 'Sí' : 'No';
                const item = document.createElement('li');
                item.textContent = `ID: ${proveedor.id} - Nombre: ${proveedor.nombre} - Contacto: ${proveedor.contacto} - Activo: ${activoTexto}`;

                // Botones
                const btnEliminar = crearBoton('Eliminar', '10px', () => eliminarProveedor(proveedor.id));
                const btnEditar = crearBoton('Editar', '5px', () => prepararEdicionProveedor(proveedor));

                item.appendChild(btnEliminar);
                item.appendChild(btnEditar);
                lista.appendChild(item);
            });
        })
        .catch(error => console.error('Error al cargar proveedores:', error));
}

function manejarSubmitProveedor() {
    const id = document.getElementById('proveedor-id').value;
    const nombre = document.getElementById('proveedor-nombre').value;
    const contacto = parseInt(document.getElementById('proveedor-contacto').value);
    const activo = document.getElementById('proveedor-activo').checked; 

    const metodo = modoEditarProveedor ? 'PUT' : 'POST';
    const url = modoEditarProveedor ? `/proveedores/${idEditarProveedor}` : '/proveedores';
    const cuerpo = { id, nombre, contacto, activo };

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo)
    })
    .then(response => {
        if (!response.ok) throw new Error(`Error al ${modoEditarProveedor ? 'actualizar' : 'agregar'} proveedor`);
        return response.json();
    })
    .then(() => {
        resetFormulario('proveedor');
        cargarProveedores();
    })
    .catch(error => console.error(`Error en la operación de proveedor:`, error));
}

function eliminarProveedor(id) {
    if (!confirm(`¿Eliminar proveedor con ID ${id}?`)) return;

    fetch(`/proveedores/${id}`, { method: 'DELETE' })
        .then(response => {
            if (!response.ok) throw new Error("Error al eliminar proveedor");
            cargarProveedores();
        })
        .catch(error => console.error('Error al eliminar proveedor:', error));
}

function prepararEdicionProveedor(proveedor) {
    document.getElementById('proveedor-id').value = proveedor.id;
    document.getElementById('proveedor-nombre').value = proveedor.nombre;
    document.getElementById('proveedor-contacto').value = proveedor.contacto;
    document.getElementById('proveedor-activo').checked = proveedor.activo;

    modoEditarProveedor = true;
    idEditarProveedor = proveedor.id;
    document.getElementById('btn-submit-proveedor').textContent = "Actualizar Proveedor";
}

/* -------------------------------------------------------------------------- */
/* UTILIDADES                               */
/* -------------------------------------------------------------------------- */

function crearBoton(texto, margen, onClickHandler) {
    const btn = document.createElement('button');
    btn.textContent = texto;
    btn.style.marginLeft = margen;
    btn.onclick = onClickHandler;
    return btn;
}

function resetFormulario(entidad) {
    switch (entidad) {
        case 'celular':
            document.getElementById('form-celular').reset();
            modoEditarCelular = false;
            idEditarCelular = null;
            document.getElementById('btn-submit-celular').textContent = "Agregar Celular";
            break;
        case 'cliente':
            document.getElementById('form-cliente').reset();
            modoEditarCliente = false;
            idEditarCliente = null;
            document.getElementById('btn-submit-cliente').textContent = "Agregar Cliente";
            break;
        case 'proveedor':
            document.getElementById('form-proveedor').reset();
            modoEditarProveedor = false;
            idEditarProveedor = null;
            document.getElementById('btn-submit-proveedor').textContent = "Agregar Proveedor";
            // Asegurarse de que el checkbox de activo vuelva a checked por defecto
            document.getElementById('proveedor-activo').checked = true;
            break;
        default:
            console.error('Entidad no reconocida para resetear formulario.');
    }
}