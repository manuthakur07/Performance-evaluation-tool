import express from "express";
import {
  hrDashboard,
  createFeedbackCycle,
  getFeedbackCycles,
  closeFeedbackCycle,
} from "../controllers/hrController.js";

import { verifyToken, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles("HR"),
  hrDashboard
);

router.post(
  "/cycle",
  verifyToken,
  authorizeRoles("HR"),
  createFeedbackCycle
);
router.get(
  "/cycles",
  verifyToken,
  authorizeRoles("HR"),
  getFeedbackCycles
);
router.patch(
  "/cycle/:id/close",
  verifyToken,
  authorizeRoles("HR"),
  closeFeedbackCycle
);

export default router;