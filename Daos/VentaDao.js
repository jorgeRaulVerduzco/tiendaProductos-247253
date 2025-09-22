import { pool } from "../config/db.js";

export class VentaDAO {
  static async crear(venta) {
    const sql = "INSERT INTO venta (total,iva) VALUES (?,?)";
    const params = [venta.total, venta.iva];
    const [result] = await pool.execute(sql, params);
    return result.insertId;
  }

  static async obtenerTodos() {
    const [rows] = await pool.execute("SELECT * FROM venta");
    return rows;
  }

  static async obtenerPorId(id) {
    const [rows] = await pool.execute("SELECT * FROM venta WHERE id = ?", [
      id,
    ]);
    return rows[0];
  }

  static async actualizar(id, venta) {
    const sql = "UPDATE venta SET total = ?, iva= ? WHERE id= ?";
    const params = [venta.total, venta.iva, id];
    const [result] = await pool.execute(sql, params);
    return result.affectedRows;
  }

  static async eliminar(id) {
    const [result] = await pool.execute("DELETE FROM venta WHERE id =?", [id]);
    return result.affectedRows;
  }
}
