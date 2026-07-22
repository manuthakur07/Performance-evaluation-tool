import express from "express";
import {
  getMyTeam,
  getActiveCycles,
  submitFeedback,
} from "../controllers/managerController.js";
import {
  verifyToken,
  authorizeRoles,
} from "../middleware/auth.js";

const router = express.Router();

// Get Manager Team
router.get(
  "/team",
  verifyToken,
  authorizeRoles("MANAGER"),
  getMyTeam
);

// Get Active Feedback Cycles
router.get(
  "/cycles",
  verifyToken,
  authorizeRoles("MANAGER"),
  getActiveCycles
);

// Submit Feedback
router.post(
  "/feedback",
  verifyToken,
  authorizeRoles("MANAGER"),
  submitFeedback
);

export default router;