
console.log("chichos.js conectado");

// ===================================
// 1. BOTÓN VOLVER AL INICIO
// ===================================

const botonInicio = document.getElementById("volverInicio");

if (botonInicio) {
    window.addEventListener("scroll", () => {
        botonInicio.classList.toggle("mostrar", window.scrollY > 300);
    });

    botonInicio.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ===================================
// 2. PRODUCTOS DEL BACKEND
// ===================================

// El catálogo ahora se obtiene desde Node.js
let productos = [];

// ===================================
// 3. CANASTA CON LOCALSTORAGE
// ===================================

let canasta = JSON.parse(localStorage.getItem("canastaChichos")) || [];

function guardarCanasta() {
    localStorage.setItem("canastaChichos", JSON.stringify(canasta));
}

function actualizarContador() {
    const contador = document.getElementById("contador-canasta");

    if (contador) {
        const cantidad = canasta.reduce(
            (total, producto) => total + producto.cantidad, 0
        );

        contador.textContent = cantidad;
    }
}

// ===================================
// 4. MOSTRAR PRODUCTOS EN INDEX 2
// ===================================

function mostrarCatalogo() {
    const secciones = document.querySelectorAll(".productos-grid");

    secciones.forEach(seccion => {
        const categoria = seccion.dataset.categoria;

        const productosCategoria = productos.filter(
            producto => producto.categoria === categoria
        );

        productosCategoria.forEach(producto => {

            // Columna responsive de Bootstrap
            const columna = document.createElement("div");
            columna.className = "col-6 col-md-4 col-lg-3 d-flex";

            // Tarjeta del producto
            const tarjeta = document.createElement("article");
            tarjeta.className = "producto-tienda card h-100 w-100";

            tarjeta.innerHTML = `
                <div class="producto-imagen">
                    <img
                        src="${producto.imagen}"
                        alt="${producto.nombre}"
                        class="img-fluid"
                    >
                </div>

                <div class="card-body d-flex flex-column text-center">

                    <h3 class="card-title fs-5">
                        ${producto.nombre}
                    </h3>

                    <p class="precio-producto mt-auto fw-bold">
                        S/ ${producto.precio.toFixed(2)}
                    </p>

                    <button class="boton-agregar btn btn-warning w-100"
                            type="button">
                        <i class="fa-solid fa-plus"></i> Agregar
                    </button>

                </div>
            `;

            tarjeta.querySelector(".boton-agregar")
                .addEventListener("click", () => {
                    agregarProducto(producto.id);
                });

            columna.appendChild(tarjeta);
            seccion.appendChild(columna);
        });
    });
}

function agregarProducto(id) {
    const productoExistente = canasta.find(p => p.id === id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        canasta.push({ id: id, cantidad: 1 });
    }

    guardarCanasta();
    actualizarContador();

    alert("¡Producto agregado a tu canasta!");
}

// ===================================
// 5. MOSTRAR CANASTA EN INDEX 3
// ===================================

function mostrarCanasta() {
    const contenedor = document.getElementById("lista-canasta");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    if (canasta.length === 0) {
        contenedor.innerHTML = `
            <p>Tu canasta está vacía.</p>
            <a href="index2.html">Ir al catálogo</a>
        `;

        actualizarTotal();
        return;
    }

    canasta.forEach(item => {
        const producto = productos.find(p => p.id === item.id);

        if (!producto) return;

        const fila = document.createElement("article");
        fila.classList.add("producto-canasta");

        fila.innerHTML = `
            <div>
                <h3>${producto.nombre}</h3>
                <p>S/ ${producto.precio.toFixed(2)} por unidad</p>
                <strong>Subtotal: S/ ${(producto.precio * item.cantidad).toFixed(2)}</strong>
            </div>

            <div class="controles-cantidad">
                <button type="button" class="disminuir">−</button>
                <span>${item.cantidad}</span>
                <button type="button" class="aumentar">+</button>
                <button type="button" class="eliminar">Eliminar</button>
            </div>
        `;

        fila.querySelector(".aumentar").addEventListener("click", () => {
            item.cantidad++;
            actualizarCanasta();
        });

        fila.querySelector(".disminuir").addEventListener("click", () => {
            item.cantidad--;

            if (item.cantidad <= 0) {
                canasta = canasta.filter(p => p.id !== item.id);
            }

            actualizarCanasta();
        });

        fila.querySelector(".eliminar").addEventListener("click", () => {
            canasta = canasta.filter(p => p.id !== item.id);
            actualizarCanasta();
        });

        contenedor.appendChild(fila);
    });

    actualizarTotal();
}

function actualizarTotal() {
    const elementoTotal = document.getElementById("total-canasta");

    if (!elementoTotal) return;

    const total = canasta.reduce((suma, item) => {
        const producto = productos.find(p => p.id === item.id);

        return suma + (producto ? producto.precio * item.cantidad : 0);
    }, 0);

    elementoTotal.textContent = `S/ ${total.toFixed(2)}`;
}

function actualizarCanasta() {
    guardarCanasta();
    mostrarCanasta();
    actualizarContador();
}

// ===================================
// 6. CONFIRMAR PEDIDO
// ===================================


const formulario = document.getElementById("formulario-pedido");

if (formulario) {

    formulario.addEventListener("submit", async (evento) => {

        evento.preventDefault();

        // Obtener los datos
        const nombre = document.getElementById("nombre").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const direccion = document.getElementById("direccion").value.trim();
        const referencia = document.getElementById("referencia")?.value.trim() || "";
        const pago = document.getElementById("metodo-pago").value;

        // Validar nombre
        if (nombre.length < 3) {
            alert("Error: El nombre debe tener al menos 3 caracteres.");
            return;
        }

        // Validar celular peruano
        if (!/^\d{9}$/.test(telefono)) {
            alert("Error: El número de celular debe contener exactamente 9 dígitos.");
            return;
        }

        // Validar dirección
        if (direccion.length < 5) {
            alert("Error: Ingresa una dirección válida.");
            return;
        }

        // Validar método de pago
        if (pago === "") {
            alert("Error: Debes seleccionar un método de pago.");
            return;
        }

        // Validar canasta
        if (canasta.length === 0) {
            alert("Error: Tu canasta está vacía.");
            return;
        }

        // Preparar los datos del pedido
        const pedido = {
            nombre,
            telefono,
            direccion,
            referencia,
            metodoPago: pago,
            productos: canasta.map(producto => ({
                id: producto.id,
                cantidad: producto.cantidad
            }))
        };

        try {

            // Enviar pedido al backend
            const respuesta = await fetch("/api/pedidos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(pedido)
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje || "No se pudo registrar el pedido.");
            }

            // Confirmar pedido
            alert("¡Pedido registrado correctamente!");

            // Vaciar canasta
            canasta = [];
            guardarCanasta();
            mostrarCanasta();
            actualizarContador();

            // Limpiar formulario
            formulario.reset();

            console.log("Pedido registrado:", resultado.pedido);

        } catch (error) {

            console.error("Error al enviar pedido:", error);
            alert(error.message || "No se pudo conectar con el servidor.");

        }

    });

}


// ===================================
// 7. CONECTAR CON LA API DE NODE.JS
// ===================================

async function cargarProductos() {

    try {

        const respuesta = await fetch("/api/productos");

        if (!respuesta.ok) {
            throw new Error("Error al obtener los productos");
        }

        productos = await respuesta.json();

        console.log("Productos cargados desde el servidor:", productos);

        // Inicializar después de recibir los productos
        mostrarCatalogo();
        mostrarCanasta();
        actualizarContador();

    } catch (error) {

        console.error("Error al conectar con la API:", error);

        alert("No se pudo cargar el catálogo. Comprueba que el servidor esté funcionando.");

    }
}

// Ejecutar la carga del catálogo
cargarProductos();
