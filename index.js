// Imports
import { ProductoDAO } from "./daos/productoDAO.js";
import { VentaDAO } from "./daos/ventaDAO.js";
import { ProductoVentaDAO } from "./daos/productoVentaDAO.js";
import { pool } from "./config/db.js";

// ============================
// PRUEBAS PRODUCTO
// ============================
async function runTestsProduct() {
  try {
    console.log("\n=========== PRUEBAS DAO PRODUCTO ===========\n");

    // --- Crear producto ---
    console.log("\n--- Crear producto ---");
    const prod1 = await ProductoDAO.crear({
      nombre: "Laptop",
      precio: 15000,
      cantidad: 10,
    });
    console.log("Producto creado:", prod1);

    const prod2 = await ProductoDAO.crear({
      nombre: "Laptop",
      precio: 15000,
      cantidad: 10,
    });
    console.log("Producto creado:", prod2);

    // --- Listar productos ---
    console.log("\n--- Listar productos ---");
    const productos = await ProductoDAO.obtenerTodos();
    console.log(productos);

    // --- Actualizar producto ---
    console.log("\n--- Actualizar producto ---");
    await ProductoDAO.actualizar(prod1, {
      nombre: "Laptop Gamer",
      precio: 18000,
      cantidad: 8,
    });
    const productoActualizado = await ProductoDAO.obtenerPorId(prod1);
    console.log(productoActualizado);

    // --- Eliminar producto ---
    console.log("\n--- Eliminar producto ---");
    await ProductoDAO.eliminar(prod2);
    const productosFinal = await ProductoDAO.obtenerTodos();
    console.log(productosFinal);
  } catch (err) {
    pool.end();
    console.error("Error en pruebas:", err.message);
  }
}

// ============================
// PRUEBAS VENTA
// ============================
async function runTestsVenta() {
  try {
    console.log("\n=========== PRUEBAS DAO VENTA ===========\n");

    // --- Crear venta ---
    console.log("\n--- Crear venta ---");
    const venta = await VentaDAO.crear({ total: 10, iva: 100 });
    console.log("Venta creada:", venta);

    // --- Listar ventas ---
    console.log("\n--- Listar ventas ---");
    const ventas = await VentaDAO.obtenerTodos();
    console.log(ventas);

    // --- Actualizar venta ---
    console.log("\n--- Actualizar venta ---");
    await VentaDAO.actualizar(venta, { total: 2000, iva: 320 });
    const ventaActualizada = await VentaDAO.obtenerPorId(venta);
    console.log(ventaActualizada);

    // --- Eliminar venta ---
    console.log("\n--- Eliminar venta ---");
    await VentaDAO.eliminar(venta);
    const ventasFinal = await VentaDAO.obtenerTodos();
    console.log(ventasFinal);
  } catch (err) {
    console.error("Error en pruebas:", err.message);
  }
}

// ============================
// PRUEBAS PRODUCTO-VENTA
// ============================
async function runTestsProductVenta() {
  try {
    console.log("\n=========== PRUEBAS DAO PRODUCTO-VENTA ===========\n");

    console.log("\n--- Crear productoVenta con transacción ---");
    const pid = await ProductoDAO.crear({
      nombre: "Mouse",
      precio: 500,
      cantidad: 20,
    });
    const vid = await VentaDAO.crear({
      total: 0,
      iva: 0,
    });

    const pv = await ProductoVentaDAO.crear({
      venta_id: vid, // ✅ venta_id (no idVenta)
      producto_id: pid,
      cantidadVendida: 2, // ✅ Correcto
      precioVenta: 500,
    });

    console.log("ProductoVenta creado:", pv);

    console.log("\n--- Listar productoVenta ---");
    const listaPV = await ProductoVentaDAO.obtenerPorVenta(vid);
    console.log(listaPV);
    pool.end();
  } catch (err) {
    pool.end();
    console.error("Error en pruebas:", err.message);
  }
}

(async () => {
  try {
    await runTestsProduct();
    await runTestsVenta();
    await runTestsProductVenta();
  } catch (err) {
    console.error("Error en pruebas generales:", err.message);
  }
})();
