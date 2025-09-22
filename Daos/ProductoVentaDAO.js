import { pool } from "../config/db.js";

export class ProductoVentaDAO {
  static async crear(data) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const subtotal = data.cantidadVendida * data.precioVenta;

      const [insertResult] = await conn.query(
        "INSERT INTO productoVenta (venta_id, producto_id, cantidadVendida, subtotal, precioVenta) VALUES (?, ?, ?, ?, ?)",
        [
          data.venta_id,
          data.producto_id,
          data.cantidadVendida,
          subtotal,
          data.precioVenta,
        ]
      );

      await conn.query(
        "UPDATE producto SET cantidad = cantidad - ? WHERE id = ? AND cantidad >= ?",
        [data.cantidadVendida, data.producto_id, data.cantidadVendida]
      );

      await conn.commit();

      return {
        insertId: insertResult.insertId,
        affectedRows: insertResult.affectedRows,
        subtotal: subtotal,
      };
    } catch (error) {
      await conn.rollback();
      console.error("Error al crear producto venta:", error);
      throw error;
    } finally {
      conn.release();
    }
  }

  static async obtenerPorVenta(venta_id) {
    const [rows] = await pool.execute(
      "SELECT * FROM productoVenta WHERE venta_id=?",
      [venta_id]
    );
    return rows;
  }

  static async eliminar(id) {
    const [result] = await pool.execute(
      "DELETE FROM productoVenta WHERE id =?",
      [id]
    );

    return result.affectedRows;
  }

  static async obtenerTodos() {
    const [rows] = await pool.execute("SELECT * FROM productoVenta");
    return rows;
  }
}
