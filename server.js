
const express = require("express");
const path = require("path");
const fs = require("fs/promises");

const app = express();
const PORT = 3000;

app.use(express.json());

// Leer los productos
const productos = require("./data/productos.json");

// API para obtener productos
app.get("/api/productos", (req, res) => {
    res.json(productos);
});

// API para registrar pedidos
app.post("/api/pedidos", async (req, res) => {
    try {
        const {
            nombre,
            telefono,
            direccion,
            referencia,
            metodoPago,
            productos: carrito
        } = req.body;

        // Validar los datos del cliente
        if (
            typeof nombre !== "string" ||
            nombre.trim().length < 3 ||
            typeof telefono !== "string" ||
            !/^\d{9}$/.test(telefono) ||
            typeof direccion !== "string" ||
            direccion.trim().length < 5 ||
            typeof metodoPago !== "string" ||
            !metodoPago.trim()
        ) {
            return res.status(400).json({
                mensaje: "Los datos del cliente no son válidos."
            });
        }

        // Validar el carrito
        if (!Array.isArray(carrito) || carrito.length === 0) {
            return res.status(400).json({
                mensaje: "El carrito está vacío."
            });
        }

        // Obtener los productos y calcular el total desde el servidor
        const detallePedido = [];

        for (const item of carrito) {
            const producto = productos.find(
                p => p.id === Number(item.id)
            );

            const cantidad = Number(item.cantidad);

            if (!producto || !Number.isInteger(cantidad) || cantidad <= 0) {
                return res.status(400).json({
                    mensaje: "Hay un producto o una cantidad no válida."
                });
            }

            detallePedido.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                cantidad: cantidad,
                subtotal: Number((producto.precio * cantidad).toFixed(2))
            });
        }

        const total = Number(
            detallePedido
                .reduce((suma, item) => suma + item.subtotal, 0)
                .toFixed(2)
        );

        // Crear el pedido
        const nuevoPedido = {
            id: Date.now(),
            fecha: new Date().toISOString(),
            cliente: {
                nombre: nombre.trim(),
                telefono,
                direccion: direccion.trim(),
                referencia: typeof referencia === "string"
                    ? referencia.trim()
                    : "",
                metodoPago: metodoPago.trim()
            },
            productos: detallePedido,
            total
        };

        // Preparar el archivo de pedidos
        const rutaPedidos = path.join(__dirname, "data", "pedidos.json");

        await fs.mkdir(path.dirname(rutaPedidos), { recursive: true });

        let pedidos = [];

        try {
            const contenido = await fs.readFile(rutaPedidos, "utf8");
            pedidos = JSON.parse(contenido);
        } catch (error) {
            if (error.code !== "ENOENT") {
                throw error;
            }
        }

        pedidos.push(nuevoPedido);

        await fs.writeFile(
            rutaPedidos,
            JSON.stringify(pedidos, null, 4),
            "utf8"
        );

        res.status(201).json({
            mensaje: "Pedido registrado correctamente.",
            pedido: nuevoPedido
        });

    } catch (error) {
        console.error("Error al registrar el pedido:", error);

        res.status(500).json({
            mensaje: "Ocurrió un error al guardar el pedido."
        });
    }
});

// Mostrar el frontend
app.use(express.static(path.join(__dirname, "front-end")));

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
