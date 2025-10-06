import mysql from "mysql";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // si no tenés contraseña en XAMPP
  database: "usuarios_db",
  port: 3306
});
