import { pool } from "../config/db.js";

export class ProductoDAO {
  static async crear(producto) {
    const sql =
      "INSERT INTO producto (nombre, precio, cantidad) VALUES (?, ?, ?)";
    const params = [producto.nombre, producto.precio, producto.cantidad];
    const [result] = await pool.execute(sql, params);
    return result.insertId;
  }

  static async obtenerTodos() {
    const [rows] = await pool.execute("SELECT * FROM producto");
    return rows;
  }

  static async obtenerPorId(id) {
    const [rows] = await pool.execute("SELECT * FROM producto WHERE id = ?", [
      id,
    ]);
    return rows[0];
  }

  static async actualizar(id, producto) {
    const sql =
      "UPDATE producto SET nombre = ?, precio=?, cantidad=? WHERE id = ?";
    const params = [producto.nombre, producto.precio, producto.cantidad, id];
    const [result] = await pool.execute(sql, params);
    return result.affectedRows;
  }

  static async eliminar(id) {
    const [result] = await pool.execute("DELETE FROM producto WHERE id = ?", [
      id,
    ]);

    return result.affectedRows;
  }
}
