const connection = require("../config/db");

// Crear reserva
const crearReserva = (req, res) => {
  const { usuario_id, cancha_id, fecha, horario } = req.body;

  if (!usuario_id || !cancha_id || !fecha || !horario) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios"
    });
  }

  const query = `
    INSERT INTO reservas (usuario_id, cancha_id, fecha, horario)
    VALUES (?, ?, ?, ?)
  `;

  connection.query(
    query,
    [usuario_id, cancha_id, fecha, horario],
    (error) => {
      if (error) {
        if (error.code === "ER_DUP_ENTRY") {
          return res.status(400).json({
            message: "La cancha ya está reservada en ese horario"
          });
        }
        return res.status(500).json({
          message: "Error al crear la reserva"
        });
      }

      res.status(201).json({
        message: "Reserva creada correctamente"
      });
    }
  );
};

// Listar todas las reservas
const getReservas = (req, res) => {
  const query = `
    SELECT 
      r.id,
      u.nombre AS usuario,
      c.nombre AS cancha,
      r.fecha,
      r.horario,
      r.estado
    FROM reservas r
    JOIN usuarios u ON r.usuario_id = u.id
    JOIN canchas c ON r.cancha_id = c.id
    ORDER BY r.fecha, r.horario
  `;

  connection.query(query, (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        message: "Error al obtener reservas"
      });
    }

    res.json(results);
  });
};

// Listar reservas por usuario
const getReservasPorUsuario = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT 
      r.id,
      c.nombre AS cancha,
      r.fecha,
      r.horario,
      r.estado
    FROM reservas r
    JOIN canchas c ON r.cancha_id = c.id
    WHERE r.usuario_id = ?
    ORDER BY r.fecha, r.horario
  `;

  connection.query(query, [id], (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        message: "Error al obtener reservas del usuario"
      });
    }

    res.json(results);
  });
};

module.exports = {
  crearReserva,
  getReservas,
  getReservasPorUsuario
};

