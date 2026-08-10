// ==========================================
// DATOS DEL ADMINISTRADOR
// ==========================================

let usuarioCorrecto =
    localStorage.getItem("usuarioAdmin") || "admin";

let passwordCorrecto =
    localStorage.getItem("passwordAdmin") || "1234";


// ==========================================
// ELEMENTOS DEL LOGIN
// ==========================================

const loginForm =
    document.getElementById("loginForm");

const panelAdmin =
    document.getElementById("panelAdmin");

const login =
    document.getElementById("login");

const mensajeLogin =
    document.getElementById("mensajeLogin");


// ==========================================
// LOGIN
// ==========================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario =
        document
            .getElementById("usuario")
            .value
            .trim();

    const password =
        document
            .getElementById("password")
            .value;


    if (
        usuario === usuarioCorrecto &&
        password === passwordCorrecto
    ) {

        login.style.display =
            "none";

        panelAdmin.style.display =
            "block";

        mostrarClientes();

    } else {

        mensajeLogin.textContent =
            "Usuario o contraseña incorrectos.";

    }

});


// ==========================================
// CERRAR SESIÓN
// ==========================================

const cerrarSesion =
    document.getElementById("cerrarSesion");

cerrarSesion.addEventListener("click", function() {

    panelAdmin.style.display =
        "none";

    login.style.display =
        "flex";

    document.getElementById(
        "usuario"
    ).value = "";

    document.getElementById(
        "password"
    ).value = "";

    mensajeLogin.textContent =
        "";

    volverMenu();

});


// ==========================================
// DATOS DE CLIENTES
// ==========================================

let clientes =
    JSON.parse(
        localStorage.getItem("clientes")
    ) || [];


// ==========================================
// DATOS DE PAGOS
// ==========================================

let pagos =
    JSON.parse(
        localStorage.getItem("pagos")
    ) || [];


// ==========================================
// GUARDAR CLIENTES
// ==========================================

function guardarClientes() {

    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );

}


// ==========================================
// GUARDAR PAGOS
// ==========================================

function guardarPagos() {

    localStorage.setItem(
        "pagos",
        JSON.stringify(pagos)
    );

}


// ==========================================
// REGISTRAR CLIENTE
// ==========================================

const formCliente =
    document.getElementById(
        "formCliente"
    );

formCliente.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const nombre =
            document
                .getElementById(
                    "nombreCliente"
                )
                .value
                .trim();

        const telefono =
            document
                .getElementById(
                    "telefonoCliente"
                )
                .value
                .trim();


        if (
            nombre === "" ||
            telefono === ""
        ) {

            document.getElementById(
                "mensajeCliente"
            ).textContent =
                "Completa todos los campos.";

            return;

        }


        const clienteExiste =
            clientes.some(
                function(cliente) {

                    return (
                        cliente.telefono ===
                        telefono
                    );

                }
            );


        if (clienteExiste) {

            document.getElementById(
                "mensajeCliente"
            ).textContent =
                "Ya existe un cliente con ese número.";

            return;

        }


        const nuevoCliente = {

            nombre:
                nombre,

            telefono:
                telefono,

            ultimoPago:
                0,

            fechaPago:
                "",

            vencimiento:
                ""

        };


        clientes.push(
            nuevoCliente
        );

        guardarClientes();


        document.getElementById(
            "mensajeCliente"
        ).textContent =
            "Cliente registrado correctamente.";


        formCliente.reset();

        mostrarClientes();

    }
);


// ==========================================
// BUSCAR CLIENTE
// ==========================================

const buscarCliente =
    document.getElementById(
        "buscarCliente"
    );

buscarCliente.addEventListener(
    "click",
    function() {

        const telefono =
            document
                .getElementById(
                    "buscarTelefono"
                )
                .value
                .trim();

        buscarClientePorTelefono(
            telefono
        );

    }
);


function buscarClientePorTelefono(
    telefono
) {

    const cliente =
        clientes.find(
            function(cliente) {

                return (
                    cliente.telefono ===
                    telefono
                );

            }
        );


    const resultado =
        document.getElementById(
            "resultadoCliente"
        );


    if (!cliente) {

        resultado.innerHTML =
            "<p>No se encontró ningún cliente.</p>";

        return;

    }


    mostrarDatosCliente(
        cliente
    );

}


// ==========================================
// MOSTRAR DATOS DEL CLIENTE
// ==========================================

function mostrarDatosCliente(
    cliente
) {

    const resultado =
        document.getElementById(
            "resultadoCliente"
        );


    let estado =
        "SIN MEMBRESÍA";

    let claseEstado =
        "estado-vencida";


    if (
        cliente.vencimiento !== ""
    ) {

        const hoy =
            new Date();

        hoy.setHours(
            0,
            0,
            0,
            0
        );


        const vencimiento =
            new Date(
                cliente.vencimiento +
                "T00:00:00"
            );


        if (
            vencimiento >= hoy
        ) {

            estado =
                "ACTIVA";

            claseEstado =
                "estado-activa";

        } else {

            estado =
                "VENCIDA";

        }

    }


    resultado.innerHTML = `

        <div class="cliente-resultado">

            <h3>
                ${cliente.nombre}
            </h3>

            <p>
                <strong>Teléfono:</strong>
                ${cliente.telefono}
            </p>

            <p>
                <strong>Último pago:</strong>
                L. ${cliente.ultimoPago}
            </p>

            <p>
                <strong>Fecha del pago:</strong>
                ${cliente.fechaPago || "No registrado"}
            </p>

            <p>
                <strong>Vencimiento:</strong>
                ${cliente.vencimiento || "No registrado"}
            </p>

            <p>
                <strong>Membresía:</strong>

                <span class="${claseEstado}">
                    ${estado}
                </span>
            </p>

            <div class="acciones-cliente">

                <button
                    onclick="editarCliente('${cliente.telefono}')"
                    class="btn-editar"
                >
                    ✏️ EDITAR
                </button>

                <button
                    onclick="eliminarCliente('${cliente.telefono}')"
                    class="btn-eliminar"
                >
                    🗑️ ELIMINAR
                </button>

            </div>

        </div>

    `;

}


// ==========================================
// MOSTRAR CLIENTES
// ==========================================

function mostrarClientes() {

    const resultado =
        document.getElementById(
            "resultadoCliente"
        );


    if (
        clientes.length === 0
    ) {

        resultado.innerHTML =
            "<p>No hay clientes registrados.</p>";

        return;

    }


    resultado.innerHTML = `

        <h3>
            CLIENTES REGISTRADOS
        </h3>

        <p>
            Busca un cliente por teléfono
            para ver sus datos.
        </p>

        <p>
            Total de clientes:
            <strong>
                ${clientes.length}
            </strong>
        </p>

    `;

}


// ==========================================
// EDITAR CLIENTE
// ==========================================

function editarCliente(
    telefonoOriginal
) {

    const cliente =
        clientes.find(
            function(cliente) {

                return (
                    cliente.telefono ===
                    telefonoOriginal
                );

            }
        );


    if (!cliente) {

        alert(
            "No se encontró el cliente."
        );

        return;

    }


    const nuevoNombre =
        prompt(
            "Ingrese el nuevo nombre:",
            cliente.nombre
        );


    if (
        nuevoNombre === null
    ) {

        return;

    }


    const nombreLimpio =
        nuevoNombre.trim();


    if (
        nombreLimpio === ""
    ) {

        alert(
            "El nombre no puede estar vacío."
        );

        return;

    }


    const nuevoTelefono =
        prompt(
            "Ingrese el nuevo número de teléfono:",
            cliente.telefono
        );


    if (
        nuevoTelefono === null
    ) {

        return;

    }


    const telefonoLimpio =
        nuevoTelefono.trim();


    if (
        telefonoLimpio === ""
    ) {

        alert(
            "El teléfono no puede estar vacío."
        );

        return;

    }


    const telefonoExiste =
        clientes.some(
            function(otroCliente) {

                return (
                    otroCliente.telefono ===
                    telefonoLimpio &&
                    otroCliente.telefono !==
                    telefonoOriginal
                );

            }
        );


    if (
        telefonoExiste
    ) {

        alert(
            "Ya existe otro cliente con ese número."
        );

        return;

    }


    const nuevoPago =
        prompt(
            "Ingrese el nuevo monto del último pago:",
            cliente.ultimoPago || 0
        );


    if (
        nuevoPago === null
    ) {

        return;

    }


    const pagoNumero =
        Number(nuevoPago);


    if (
        isNaN(pagoNumero) ||
        pagoNumero < 0
    ) {

        alert(
            "Ingrese un monto válido."
        );

        return;

    }


    const nuevaFechaPago =
        prompt(
            "Ingrese la fecha del último pago (AAAA-MM-DD):",
            cliente.fechaPago || ""
        );


    if (
        nuevaFechaPago === null
    ) {

        return;

    }


    const nuevoVencimiento =
        prompt(
            "Ingrese la fecha de vencimiento (AAAA-MM-DD):",
            cliente.vencimiento || ""
        );


    if (
        nuevoVencimiento === null
    ) {

        return;

    }


    const telefonoAnterior =
        cliente.telefono;

    const nombreAnterior =
        cliente.nombre;


    cliente.nombre =
        nombreLimpio;

    cliente.telefono =
        telefonoLimpio;

    cliente.ultimoPago =
        pagoNumero;

    cliente.fechaPago =
        nuevaFechaPago;

    cliente.vencimiento =
        nuevoVencimiento;


    for (
        let i = pagos.length - 1;
        i >= 0;
        i--
    ) {

        if (
            pagos[i].telefono ===
                telefonoAnterior &&
            pagos[i].nombre ===
                nombreAnterior
        ) {

            pagos[i].telefono =
                telefonoLimpio;

            pagos[i].nombre =
                nombreLimpio;

            pagos[i].monto =
                pagoNumero;

            pagos[i].fecha =
                nuevaFechaPago;

            break;

        }

    }


    guardarClientes();

    guardarPagos();


    alert(
        "Cliente y último pago actualizados correctamente."
    );


    document.getElementById(
        "buscarTelefono"
    ).value =
        telefonoLimpio;


    buscarClientePorTelefono(
        telefonoLimpio
    );


    mostrarHistorial();

    mostrarResumen();

}


// ==========================================
// ELIMINAR CLIENTE
// ==========================================

function eliminarCliente(
    telefono
) {

    const cliente =
        clientes.find(
            function(cliente) {

                return (
                    cliente.telefono ===
                    telefono
                );

            }
        );


    if (!cliente) {

        alert(
            "No se encontró el cliente."
        );

        return;

    }


    const confirmar =
        confirm(
            "¿Seguro que deseas eliminar a " +
            cliente.nombre +
            "?"
        );


    if (!confirmar) {

        return;

    }


    clientes =
        clientes.filter(
            function(cliente) {

                return (
                    cliente.telefono !==
                    telefono
                );

            }
        );


    guardarClientes();


    document.getElementById(
        "resultadoCliente"
    ).innerHTML = `

        <p>
            Cliente eliminado correctamente.
        </p>

    `;

}

// ==========================================
// PLANES DE MEMBRESÍA
// ==========================================

const planPago =
    document.getElementById("planPago");

const montoPago =
    document.getElementById("montoPago");

const fechaVencimiento =
    document.getElementById(
        "fechaVencimiento"
    );


// ==========================================
// CALCULAR PRECIO Y VENCIMIENTO
// ==========================================

planPago.addEventListener(
    "change",
    function() {

        const plan =
            planPago.value;


        if (plan === "") {

            montoPago.value = "";

            fechaVencimiento.value = "";

            return;

        }


        // ==============================
        // CALCULAR PRECIO
        // ==============================

        if (plan === "semanal") {

            montoPago.value = 150;

        }

        else if (plan === "mensual") {

            montoPago.value = 500;

        }

        else if (plan === "trimestral") {

            montoPago.value = 1350;

        }


        // ==============================
        // FECHA DE VENCIMIENTO
        // ==============================

        const fecha =
            new Date();


        if (plan === "semanal") {

            fecha.setDate(
                fecha.getDate() + 7
            );

        }

        else if (plan === "mensual") {

            fecha.setMonth(
                fecha.getMonth() + 1
            );

        }

        else if (plan === "trimestral") {

            fecha.setMonth(
                fecha.getMonth() + 3
            );

        }


        const año =
            fecha.getFullYear();

        const mes =
            String(
                fecha.getMonth() + 1
            ).padStart(2, "0");

        const dia =
            String(
                fecha.getDate()
            ).padStart(2, "0");


        fechaVencimiento.value =
            `${año}-${mes}-${dia}`;

    }
);
// ==========================================
// REGISTRAR PAGO
// ==========================================

const formPago =
    document.getElementById(
        "formPago"
    );

formPago.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const telefono =
            document
                .getElementById(
                    "telefonoPago"
                )
                .value
                .trim();


        const monto =
            Number(
                document.getElementById(
                    "montoPago"
                ).value
            );


        const fecha =
            document.getElementById(
                "fechaPago"
            ).value;


        const vencimiento =
            document.getElementById(
                "fechaVencimiento"
            ).value;


        const cliente =
            clientes.find(
                function(cliente) {

                    return (
                        cliente.telefono ===
                        telefono
                    );

                }
            );


        if (!cliente) {

            document.getElementById(
                "mensajePago"
            ).textContent =
                "No existe un cliente con ese número.";

            return;

        }


       // ==========================================
// CALCULAR NUEVO VENCIMIENTO
// ==========================================

let fechaInicio = new Date();

const hoy = new Date();

hoy.setHours(0, 0, 0, 0);


// Si la membresía todavía está activa,
// la nueva membresía comienza cuando
// termina la anterior.

if (cliente.vencimiento !== "") {

    const vencimientoAnterior =
        new Date(
            cliente.vencimiento + "T00:00:00"
        );


    if (vencimientoAnterior >= hoy) {

        fechaInicio =
            vencimientoAnterior;

    }

}


// ==========================================
// CALCULAR DURACIÓN DEL PLAN
// ==========================================

const plan =
    document.getElementById(
        "planPago"
    ).value;


if (plan === "semanal") {

    fechaInicio.setDate(
        fechaInicio.getDate() + 7
    );

}

else if (plan === "mensual") {

    fechaInicio.setMonth(
        fechaInicio.getMonth() + 1
    );

}

else if (plan === "trimestral") {

    fechaInicio.setMonth(
        fechaInicio.getMonth() + 3
    );

}


// ==========================================
// CONVERTIR FECHA A AAAA-MM-DD
// ==========================================

const nuevoAño =
    fechaInicio.getFullYear();

const nuevoMes =
    String(
        fechaInicio.getMonth() + 1
    ).padStart(2, "0");

const nuevoDia =
    String(
        fechaInicio.getDate()
    ).padStart(2, "0");


const nuevoVencimiento =
    `${nuevoAño}-${nuevoMes}-${nuevoDia}`;


// ==========================================
// ACTUALIZAR CLIENTE
// ==========================================

cliente.ultimoPago =
    monto;

cliente.fechaPago =
    fecha;

cliente.vencimiento =
    nuevoVencimiento;

        const nuevoPago = {

            telefono:
                telefono,

            nombre:
                cliente.nombre,

            monto:
                monto,

            fecha:
                fecha

        };


        pagos.push(
            nuevoPago
        );


        guardarClientes();

        guardarPagos();


        document.getElementById(
            "mensajePago"
        ).textContent =
            "Pago registrado correctamente.";


        formPago.reset();


        mostrarHistorial();

        mostrarResumen();

    }
);


// ==========================================
// MOSTRAR HISTORIAL
// ==========================================

function mostrarHistorial() {

    const historial =
        document.getElementById(
            "historialPagos"
        );


    if (
        pagos.length === 0
    ) {

        historial.innerHTML =
            "<p>Todavía no hay pagos registrados.</p>";

        return;

    }


    historial.innerHTML =
        "";


    pagos.forEach(
        function(pago, indice) {

            historial.innerHTML += `

                <div class="pago">

                    <p>
                        <strong>
                            ${pago.nombre}
                        </strong>
                    </p>

                    <p>
                        Teléfono:
                        ${pago.telefono}
                    </p>

                    <p>
                        Fecha:
                        ${pago.fecha}
                    </p>

                    <p>
                        Monto:
                        L. ${Number(
                            pago.monto
                        ).toFixed(2)}
                    </p>

                    <button
                        class="btn-eliminar-pago"
                        onclick="eliminarPago(${indice})"
                    >
                        🗑️ ELIMINAR PAGO
                    </button>

                </div>

            `;

        }
    );

}


// ==========================================
// ELIMINAR PAGO
// ==========================================

function eliminarPago(
    indice
) {

    const pago =
        pagos[indice];


    if (!pago) {

        alert(
            "No se encontró el pago."
        );

        return;

    }


    const confirmar =
        confirm(
            "¿Seguro que deseas eliminar este pago?\n\n" +
            "Cliente: " +
            pago.nombre +
            "\nMonto: L. " +
            pago.monto +
            "\nFecha: " +
            pago.fecha
        );


    if (!confirmar) {

        return;

    }


    pagos.splice(
        indice,
        1
    );


    guardarPagos();


    mostrarHistorial();

    mostrarResumen();


    alert(
        "Pago eliminado correctamente."
    );

}


// ==========================================
// RESUMEN MENSUAL
// ==========================================

function mostrarResumen() {

    const resumen =
        document.getElementById(
            "resumenMensual"
        );


    const ahora =
        new Date();


    const mesActual =
        String(
            ahora.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const añoActual =
        ahora.getFullYear();


    let total = 0;

    let cantidad = 0;


    pagos.forEach(
        function(pago) {

            if (!pago.fecha) {

                return;

            }


            const partes =
                pago.fecha.split("-");


            if (
                partes.length === 3 &&
                Number(partes[0]) ===
                    añoActual &&
                partes[1] ===
                    mesActual
            ) {

                total += Number(
                    pago.monto
                );

                cantidad++;

            }

        }
    );


    resumen.innerHTML = `

        <div class="resumen-caja">

            <p>
                PAGOS DEL MES
            </p>

            <h3>
                ${cantidad}
            </h3>

            <p>
                TOTAL RECAUDADO
            </p>

            <h3>
                L. ${total.toFixed(2)}
            </h3>

        </div>

    `;

}


// ==========================================
// NAVEGACIÓN
// ==========================================

const menuAdmin =
    document.getElementById(
        "menuAdmin"
    );

const seccionClientes =
    document.getElementById(
        "seccionClientes"
    );

const seccionPago =
    document.getElementById(
        "seccionPago"
    );

const seccionHistorial =
    document.getElementById(
        "seccionHistorial"
    );

const seccionResumen =
    document.getElementById(
        "seccionResumen"
    );


// ==========================================
// CONFIGURACIÓN
// ==========================================

const seccionConfiguracion =
    document.getElementById(
        "seccionConfiguracion"
    );


// ==========================================
// OCULTAR PANTALLAS
// ==========================================

function ocultarPantallas() {

    menuAdmin.style.display =
        "none";

    seccionClientes.style.display =
        "none";

    seccionPago.style.display =
        "none";

    seccionHistorial.style.display =
        "none";

    seccionResumen.style.display =
        "none";

    if (seccionConfiguracion) {

        seccionConfiguracion.style.display =
            "none";

    }

}


// ==========================================
// BOTÓN CLIENTES
// ==========================================

document
    .getElementById(
        "btnClientes"
    )
    .addEventListener(
        "click",
        function() {

            ocultarPantallas();

            seccionClientes.style.display =
                "block";

            mostrarClientes();

        }
    );


// ==========================================
// BOTÓN PAGOS
// ==========================================

document
    .getElementById(
        "btnPago"
    )
    .addEventListener(
        "click",
        function() {

            ocultarPantallas();

            seccionPago.style.display =
                "block";

        }
    );


// ==========================================
// BOTÓN HISTORIAL
// ==========================================

document
    .getElementById(
        "btnHistorial"
    )
    .addEventListener(
        "click",
        function() {

            ocultarPantallas();

            seccionHistorial.style.display =
                "block";

            mostrarHistorial();

        }
    );


// ==========================================
// BOTÓN RESUMEN
// ==========================================

document
    .getElementById(
        "btnResumen"
    )
    .addEventListener(
        "click",
        function() {

            ocultarPantallas();

            seccionResumen.style.display =
                "block";

            mostrarResumen();

        }
    );


// ==========================================
// BOTÓN CONFIGURACIÓN
// ==========================================

const btnConfiguracion =
    document.getElementById(
        "btnConfiguracion"
    );


if (btnConfiguracion) {

    btnConfiguracion.addEventListener(
        "click",
        function() {

            ocultarPantallas();

            seccionConfiguracion.style.display =
                "block";

            mostrarDatosAdministrador();

        }
    );

}


// ==========================================
// MOSTRAR DATOS DEL ADMINISTRADOR
// ==========================================

function mostrarDatosAdministrador() {

    const nuevoUsuario =
        document.getElementById(
            "nuevoUsuario"
        );

    if (nuevoUsuario) {

        nuevoUsuario.value =
            usuarioCorrecto;

    }

}


// ==========================================
// CAMBIAR USUARIO Y CONTRASEÑA
// ==========================================

const formConfiguracion =
    document.getElementById(
        "formConfiguracion"
    );


if (formConfiguracion) {

    formConfiguracion.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const nuevoUsuario =
                document.getElementById(
                    "nuevoUsuario"
                )
                .value
                .trim();


            const nuevaPassword =
                document.getElementById(
                    "nuevaPassword"
                ).value;


            const confirmarPassword =
                document.getElementById(
                    "confirmarPassword"
                ).value;


            const mensaje =
                document.getElementById(
                    "mensajeConfiguracion"
                );


            if (
                nuevoUsuario === ""
            ) {

                mensaje.textContent =
                    "El usuario no puede estar vacío.";

                return;

            }


            if (
                nuevaPassword === ""
            ) {

                mensaje.textContent =
                    "La contraseña no puede estar vacía.";

                return;

            }


            if (
                nuevaPassword !==
                confirmarPassword
            ) {

                mensaje.textContent =
                    "Las contraseñas no coinciden.";

                return;

            }


            if (
                nuevaPassword.length < 4
            ) {

                mensaje.textContent =
                    "La contraseña debe tener al menos 4 caracteres.";

                return;

            }


            usuarioCorrecto =
                nuevoUsuario;

            passwordCorrecto =
                nuevaPassword;


            localStorage.setItem(
                "usuarioAdmin",
                usuarioCorrecto
            );


            localStorage.setItem(
                "passwordAdmin",
                passwordCorrecto
            );


            mensaje.textContent =
                "Usuario y contraseña actualizados correctamente.";


            document.getElementById(
                "nuevaPassword"
            ).value = "";


            document.getElementById(
                "confirmarPassword"
            ).value = "";

        }
    );

}


// ==========================================
// VOLVER AL MENÚ
// ==========================================

function volverMenu() {

    ocultarPantallas();

    menuAdmin.style.display =
        "flex";

}