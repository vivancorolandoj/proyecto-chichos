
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
// 2. CATÁLOGO DE PRODUCTOS
// ===================================

const productos = [
    // REFRESCOS
    { id: 1, nombre: "Coca-Cola  personal", categoria: "Refrescos", precio: 2.50, imagen: "chichosimg/chichoscatalogo/cocacola.jpg" },
    { id: 2, nombre: "Inca Kola personal", categoria: "Refrescos", precio: 2.50, imagen: "chichosimg/chichoscatalogo/incakola.jpg" },
    { id: 3, nombre: "Agua mineral", categoria: "Refrescos", precio: 1.50, imagen: "chichosimg/chichoscatalogo/aguamineral.jpg" },

    // SNACKS
    { id: 4, nombre: "Papas Lays", categoria: "Snacks", precio: 2.00, imagen: "chichosimg/chichoscatalogo/lays.jpg" },
    { id: 5, nombre: "Doritos", categoria: "Snacks", precio: 2.50, imagen: "chichosimg/chichoscatalogo/doritos.jpg" },
    { id: 6, nombre: "Galletas Oreo", categoria: "Snacks", precio: 2.00, imagen: "chichosimg/chichoscatalogo/oreo.jpg" },

    // EMBUTIDOS
    { id: 7, nombre: "Paquete Hot dog", categoria: "Embutidos", precio: 9.00, imagen: "chichosimg/chichoscatalogo/hotdog.jpg" },
    { id: 8, nombre: "Paquete Jamón", categoria: "Embutidos", precio: 5.50, imagen: "chichosimg/chichoscatalogo/jamon.jpg" },
    { id: 9, nombre: "Paquete chorizo", categoria: "Embutidos", precio: 14.50, imagen: "chichosimg/chichoscatalogo/chorizo.jpg" },

    // LÁCTEOS
    { id: 10, nombre: "Leche evaporada", categoria: "Lácteos", precio: 4.50, imagen: "chichosimg/chichoscatalogo/lechee.jpg" },
    { id: 11, nombre: "Yogur", categoria: "Lácteos", precio: 3.50, imagen: "chichosimg/chichoscatalogo/yogur.jpg" },
    { id: 12, nombre: "Queso", categoria: "Lácteos", precio: 6.00, imagen: "chichosimg/chichoscatalogo/queso.jpg" },

    // LIMPIEZA
    { id: 13, nombre: "Detergente", categoria: "Limpieza", precio: 5.00, imagen: "chichosimg/chichoscatalogo/detergente.jpg" },
    { id: 14, nombre: "Jabón", categoria: "Limpieza", precio: 2.50, imagen: "chichosimg/chichoscatalogo/jabon.jpg" },
    { id: 15, nombre: "Lavavajillas", categoria: "Limpieza", precio: 3.50, imagen: "chichosimg/chichoscatalogo/lavavajillas.jpg" },

    // BEBIDAS ALCOHÓLICAS
    { id: 16, nombre: "Cerveza personal", categoria: "Bebidas alcohólicas", precio: 5.00, imagen: "chichosimg/chichoscatalogo/cerveza.jpg" },
    { id: 17, nombre: "Vino", categoria: "Bebidas alcohólicas", precio: 15.00, imagen: "chichosimg/chichoscatalogo/vino.jpg" },
    { id: 18, nombre: "Cerveza grande", categoria: "Bebidas alcohólicas", precio: 8.00, imagen: "chichosimg/chichoscatalogo/cervezag.jpg" },

    // ARTESANÍA
    { id: 19, nombre: "Llavero artesanal", categoria: "Artesanía", precio: 5.00, imagen: "chichosimg/chichoscatalogo/llaveroa.jpg" },
    { id: 20, nombre: "Pulsera artesanal", categoria: "Artesanía", precio: 8.00, imagen: "chichosimg/chichoscatalogo/pulseraa.jpg" },
    { id: 21, nombre: "Adorno artesanal", categoria: "Artesanía", precio: 12.00, imagen: "chichosimg/chichoscatalogo/adornoa.jpg" },

    // OTROS
    { id: 22, nombre: "Pilas", categoria: "Otros", precio: 7.00, imagen: "chichosimg/chichoscatalogo/pilas.jpg" },
    { id: 23, nombre: "Encendedor", categoria: "Otros", precio: 2.00, imagen: "chichosimg/chichoscatalogo/encendedor.jpg" },
    { id: 24, nombre: "Papel higiénico", categoria: "Otros", precio: 12.00, imagen: "chichosimg/chichoscatalogo/papelh.jpg" }
];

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

    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        // Obtener los datos
        const nombre = document.getElementById("nombre").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const direccion = document.getElementById("direccion").value.trim();
        const pago = document.getElementById("metodo-pago").value;

        // Validar nombre
        if (nombre.length < 3) {
            alert("Error: El nombre debe tener al menos 3 caracteres.");
            return;
        }

        // Validar celular peruano de 9 dígitos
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

        // Si todo está correcto
        const pedido = {
            nombre: nombre,
            telefono: telefono,
            direccion: direccion,
            referencia: document.getElementById("referencia").value.trim(),
            pago: pago,
            productos: canasta,
            fecha: new Date().toISOString()
        };

        const pedidosGuardados =
            JSON.parse(localStorage.getItem("pedidosChichos")) || [];

        pedidosGuardados.push(pedido);

        localStorage.setItem(
            "pedidosChichos",
            JSON.stringify(pedidosGuardados)
        );

        canasta = [];
        guardarCanasta();
        actualizarContador();
        mostrarCanasta();

        alert("¡Pedido registrado correctamente!");

        formulario.reset();

    });
}


// ===================================
// 7. INICIALIZAR SEGÚN LA PÁGINA
// ===================================

mostrarCatalogo();
mostrarCanasta();
actualizarContador();
