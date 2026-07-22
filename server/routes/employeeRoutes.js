import express from "express";
import {
  employeeDashboard,
  getMyFeedback,
} from "../controllers/employeeController.js";
import {
  verifyToken,
  authorizeRoles,
} from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles("EMPLOYEE"),
  employeeDashboard
);

router.get(
  "/feedback",
  verifyToken,
  authorizeRoles("EMPLOYEE"),
  getMyFeedback
);

export default router;