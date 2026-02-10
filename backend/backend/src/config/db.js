const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "reservas_canchas"
});

// Conexión
connection.connect((error) => {
  if (error) {
    console.error("❌ Error conectando a MySQL:", error.message);
    return;
  }
  console.log("✅ MySQL conectado correctamente");
});

// ============================
// TABLA USUARIOS
// ============================
const createUsersTable = `
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('USER', 'ADMIN') DEFAULT 'USER'
);
`;

connection.query(createUsersTable, (error) => {
  if (error) {
    console.error("❌ Error creando tabla usuarios:", error.message);
  } else {
    console.log("✅ Tabla 'usuarios' creada");
  }
});

// ============================
// TABLA CANCHAS
// ============================
const createCanchasTable = `
CREATE TABLE IF NOT EXISTS canchas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  tipo VARCHAR(50) NOT NULL,
  activa BOOLEAN DEFAULT true
);
`;

connection.query(createCanchasTable, (error) => {
  if (error) {
    console.error("❌ Error creando tabla canchas:", error.message);
  } else {
    console.log("✅ Tabla 'canchas' creada");
  }
});

// ============================
// TABLA RESERVAS
// ============================
const createReservasTable = `
CREATE TABLE IF NOT EXISTS reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  cancha_id INT NOT NULL,
  fecha DATE NOT NULL,
  horario TIME NOT NULL,
  estado ENUM('pendiente', 'confirmada', 'cancelada') DEFAULT 'pendiente',
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (cancha_id) REFERENCES canchas(id),
  UNIQUE (cancha_id, fecha, horario)
);
`;

connection.query(createReservasTable, (error) => {
  if (error) {
    console.error("❌ Error creando tabla reservas:", error.message);
  } else {
    console.log("✅ Tabla 'reservas' creada");
  }
});

module.exports = connection;

