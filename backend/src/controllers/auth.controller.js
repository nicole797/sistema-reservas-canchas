const connection = require("../config/db");

// Registrar usuario
const register = (req, res) => {
  const { nombre, email, password } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios"
    });
  }

  const query = `
    INSERT INTO usuarios (nombre, email, password)
    VALUES (?, ?, ?)
  `;

  connection.query(query, [nombre, email, password], (error) => {
    if (error) {
      if (error.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          message: "El email ya está registrado"
        });
      }
      return res.status(500).json({
        message: "Error al registrar usuario"
      });
    }

    res.status(201).json({
      message: "Usuario registrado correctamente"
    });
  });
};

module.exports = {
  register
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email y password son obligatorios"
    });
  }

  const query = `
    SELECT * FROM usuarios WHERE email = ?
  `;

  connection.query(query, [email], (error, results) => {
    if (error) {
      return res.status(500).json({
        message: "Error al iniciar sesión"
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: "Usuario no encontrado"
      });
    }

    const user = results[0];

    if (user.password !== password) {
      return res.status(401).json({
        message: "Contraseña incorrecta"
      });
    }

    res.json({
      message: "Login exitoso",
      usuario: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol
      }
    });
  });
};

module.exports = {
  register,
  login
};