const express = require("express");
const Appointment = require("../models/Appointment");
const protect = require("../middleware/auth");

const router = express.Router();

// TASK 6.2: guard every route in this file with one line.
// TODO (Task 6.2): router.use(protect);

/**
 * TASK 6.3 - GET /api/appointments
 * Return ONLY the appointments whose owner is req.user.id, newest first.
 */
router.use(protect);

// TASK 6.3 - GET /api/appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find({ owner: req.user.id }).sort({ scheduledFor: 1 });
    return res.status(200).json({ success: true, appointments });
  } catch (err) {
    return res.status(500).json({ success: false, msg: err.message });
  }
});
// TODO (Task 6.3)

/**
 * TASK 6.4 - POST /api/appointments
 * owner comes from the token (req.user.id), never from req.body.
 */
router.post("/", async (req, res) => {
  try {
    const { doctor, reason, scheduledFor } = req.body;
    const appointments = await Appointment.create({
      owner: req.user.id,
      doctor,
      reason, scheduledFor,

    });
    return res.status(201).json({ success: true, appointments })
  } catch (err) {
    // TODO (Task 6.4)
    return res.status(500).json({ success: false, msg: err.message });
  }
});

/**
 * TASK 6.5 - PUT /api/appointments/:id
 * Put BOTH _id and owner in the query so the database enforces ownership.
 * Nothing found -> 404 (never 403: a stranger must not learn the id exists).
 * Remember runValidators: true and new: true.
 */

// TASK 6.5 - PUT /api/appointments/:id
router.put("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }

    return res.status(200).json({ success: true, appointment });
  } catch (err) {
    return res.status(500).json({ success: false, msg: err.message });
  }
});

// TODO (Task 6.5)


/**
 * TASK 6.6 - DELETE /api/appointments/:id
 * Same ownership filter, same 404.
 */

// TODO (Task 6.6)

// TASK 6.6 - DELETE /api/appointments/:id
router.delete("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!appointment) {
      return res.status(404).json({ msg: "Appointment not found" });
    }

    return res.status(200).json({ success: true, message: "Appointment deleted" });
  } catch (err) {
    return res.status(500).json({ success: false, msg: err.message });
  }
});

module.exports = router;
