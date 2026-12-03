import express from "express";
import {
  registerAdmin,
  loginAdmin,
  getAdmins,
  updateAdminStatus,
} from "../controller/authController.js";

import confirmAdmin, {
  authorizeAdmin,
  authorizeSuperAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", confirmAdmin, authorizeSuperAdmin, registerAdmin);
router.post("/login", loginAdmin);

router.get("/me", confirmAdmin, authorizeAdmin, (req, res) => {
  return res.status(200).json({
    message: "authenticated successfully",
    user: req.user,
  });
});

router.get("/admins", confirmAdmin, authorizeSuperAdmin, getAdmins);

router.patch(
  "/admins/:id/status",
  confirmAdmin,
  authorizeSuperAdmin,
  updateAdminStatus,
);

export default router;
