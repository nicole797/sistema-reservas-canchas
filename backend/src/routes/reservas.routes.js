const express = require("express");
const router = express.Router();

const {
  crearReserva,
  getReservas,
  getReservasPorUsuario,
  cancelarReserva
} = require("../controllers/reservas.controller");

router.post("/", crearReserva);
router.get("/", getReservas);
router.get("/usuario/:id", getReservasPorUsuario);
router.put("/:id/cancelar", cancelarReserva);


module.exports = router;


