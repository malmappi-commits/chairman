import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// REGISTER ADMIN
export async function registerAdmin(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const verifiedEmail = await User.findOne({ email });

    if (verifiedEmail) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdAcct = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Account created successfully",
      user: {
        _id: createdAcct._id,
        name: createdAcct.name,
        email: createdAcct.email,
        role: createdAcct.role,
        isActive: createdAcct.isActive,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to create account",
      error: error.message,
    });
  }
}

// LOGIN ADMIN
export async function loginAdmin(req, res) {
  try {
    const info = req.body;

    const verifyEmail = await User.findOne({ email: info.email });

    if (!verifyEmail) {
      return res.status(400).json({ message: "Account does not exist" });
    }

    if (
      typeof info.password !== "string" ||
      !info.password ||
      !info.password.trim()
    ) {
      return res.status(400).json({ message: "Please enter a valid password" });
    }

    const verifyPassword = await bcrypt.compare(
      info.password,
      verifyEmail.password,
    );

    if (!verifyPassword) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    if (verifyEmail.isActive === false) {
      return res.status(403).json({ message: "Cannot access this account" });
    }

    const token = jwt.sign(
      { id: verifyEmail._id, role: verifyEmail.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to login" });
  }
}

// GET ALL ADMINISTRATORS
export async function getAdmins(req, res) {
  try {
    const admins = await User.find().select("-password").sort({ name: 1 });

    const totalAdmins = admins.length;
    const activeAdmins = admins.filter((admin) => admin.isActive).length;
    const superAdmins = admins.filter(
      (admin) => admin.role === "superadmin",
    ).length;

    return res.status(200).json({
      admins,
      statistics: {
        totalAdmins,
        activeAdmins,
        superAdmins,
      },
    });
  } catch (error) {
    console.error("Get administrators error:", error);
    return res
      .status(500)
      .json({ message: "Could not retrieve administrators" });
  }
}

// ACTIVATE / DEACTIVATE ADMIN
export async function updateAdminStatus(req, res) {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res
        .status(400)
        .json({ message: "A valid account status is required" });
    }

    if (id === req.user.id && isActive === false) {
      return res.status(400).json({
        message: "You cannot deactivate your own account",
      });
    }

    const admin = await User.findByIdAndUpdate(
      id,
      { isActive },
      { returnDocument: "after", runValidators: true },
    ).select("-password");

    if (!admin) {
      return res.status(404).json({ message: "Administrator not found" });
    }

    return res.status(200).json({
      message: `Account ${isActive ? "activated" : "deactivated"} successfully`,
      admin,
    });
  } catch (error) {
    console.error("Update administrator status error:", error);
    return res.status(500).json({ message: "Could not update account status" });
  }
}
