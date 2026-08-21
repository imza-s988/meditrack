const express = require("express");
const Appointment = require("../models/Appointment");
const User = require("../models/User");
const protect = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");

const router = express.Router();

/**
 * TASK 7.2 - GET /api/staff/appointments
 * Staff members see EVERY appointment in the clinic, with the patient's name.
 * Order matters: protect first (who are you?), then requireRole (may you?).
 *
 * Hint: Appointment.find().populate("owner", "name email").sort({ scheduledFor: 1 })
 */
router.get("/appointments", protect, requireRole("staff"), async (req, res) => {

  try {
    const appointments = await Appointment.find()
      .populate("owner", "name email")
      .sort({ scheduledFor: 1 });

    return res.status(200).json({
      success: true,
      appointments,
    });
  } catch (err) {
    return res.status(500).json({ success: false, msg: err.message });
  }
});/* TODO (Task 7.2): protect, requireRole("staff"), */
// TODO (Task 7.2)


/**
 * TASK 7.3 - PATCH /api/staff/appointments/:id/status
 * Staff may confirm or cancel ANY appointment - no owner filter here,
 * because the role itself is the permission.
 * Reject a status that is not "confirmed" or "cancelled" with 400.
 */
router.patch("/appointments/:id/status", /* TODO (Task 7.3) */ async (req, res) => {
  // TODO (Task 7.3)
  {
    try {
      const { status } = req.body;


      if (!["confirmed", "cancelled"].includes(status)) {
        return res
          .status(400)
          .json({ msg: 'Status must be "confirmed" or "cancelled"' });
      }


      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );


      if (!appointment) {
        return res.status(404).json({ msg: "Appointment not found" });
      }


      return res.status(200).json({
        success: true,
        appointment,
      });
    } catch (err) {
      return res.status(500).json({ success: false, msg: err.message });
    }
  }
});

module.exports = router;
